import type { ProbeConfig } from 'autodisco'

import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import process from 'node:process'
import discover from 'autodisco'
import { loadConfig } from 'c12'
import defu from 'defu'

import { buildBaseUrl, buildHeaders, createClient } from '../../client'

interface BrowseFacet {
  type: string
  field_name: string
}

interface BrowseClientPaths {
  '/browse': {
    get: {
      responses: {
        200: {
          content: {
            'application/json': {
              facet_counts: BrowseFacet[]
              hits: {
                document: {
                  id: string
                }
              }[]
            }
          }
        }
      }
    }
  }
}

interface CodegenArgs {
  outputDir: string
  collection?: string
  apiKey?: string
  recommendationId?: string
  suggestQuery?: string
}

/**
 * Builds the content of the augmentation file to merge generated types with the batteryincluded package types.
 *
 * @returns The content of the augmentation file as a string.
 */
function buildAugmentationFile() {
  return [
    'import type { paths as generatedPaths, components as generatedComponents } from \'./openapi/types\'',
    '',
    'declare module \'batteryincluded\' {',
    '  interface paths extends generatedPaths {}',
    '  interface components extends generatedComponents {}',
    '}',
    '',
    'export {}',
    '',
  ].join('\n')
}

function buildFilters(facets: BrowseFacet[]) {
  return Object.fromEntries(facets.flatMap<[string, number | string[]]>(({ type, field_name }) => {
    if (type === 'range') {
      return [[`f[${field_name}][from]`, 0], [`f[${field_name}][till]`, 0]]
    }

    return type === 'select'
      ? [[`f[${field_name}][]`, ['']]]
      : []
  }))
}

/**
 * Runs the code generation process for a BatteryIncluded collection.
 *
 * @param args The arguments for the code generation process.
 */
export async function codegen(args: CodegenArgs) {
  if (!args.collection) {
    throw new Error('Collection name is required. Please specify it using the --collection flag or set the BATTERYINCLUDED_COLLECTION environment variable.')
  }

  if (!args.apiKey) {
    throw new Error('API key is required. Please specify it using the --api-key flag or set the BATTERYINCLUDED_API_KEY environment variable.')
  }

  const cwd = process.cwd()

  // Resolved config from batteryincluded rc file if it exists
  const { config: resolved } = await loadConfig<Record<string, ProbeConfig | ProbeConfig[]>>({
    name: 'batteryincluded',
    cwd,
    rcFile: 'batteryincluded-rc',
    globalRc: false,
    dotenv: false,
  })

  let config: Record<string, ProbeConfig | ProbeConfig[]> = resolved ?? {}

  const suggestQuery = args.suggestQuery ?? 'a'

  const client = createClient<BrowseClientPaths>({ collection: args.collection, apiKey: args.apiKey })
  const { data } = await client.GET('/browse', { params: { query: { per_page: 10 } } })

  const documentIds = args.recommendationId ? [args.recommendationId] : data?.hits?.map(({ document }) => document.id) ?? []
  const [recommendationId] = documentIds

  if (!recommendationId) {
    throw new Error('No document found in the collection to use for generating recommendation and product page types. Please specify a document ID using the --recommendation-id flag or ensure that the collection contains at least one document.')
  }

  // Default config with required parameters if no other config provided
  config = defu(config, {
    '/browse': {
      query: {
        page: 1,
        per_page: 10,
      },
    },

    '/highlights': {},

    '/suggest': {
      query: {
        q: suggestQuery,
      },
    },

    '/recommendations': {
      query: {
        id: recommendationId,
      },
    },

    '/recommendations/cart': {
      query: {
        'ids[]': [recommendationId],
      },
    },

    '/pdp': {
      query: {
        include: 'variants,recommendations',
      },
    },

    '/similar-search': {
      query: {
        q: args.suggestQuery ?? 'sofa',
      },
    },

    '/presets': {},
  })

  const upload = {
    body: [{ id: 'PRODUCT-1002', type: 'PRODUCT' }],
    response: [{ id: 'PRODUCT-1002', success: true }],
  }

  // Run discovery to generate OpenAPI schema and types based on the provided config
  await discover({
    baseUrl: buildBaseUrl(args.collection),
    headers: buildHeaders(args.apiKey),

    outputDir: args.outputDir,

    generate: {
      markdown: false,
      openapi: {
        typescript: true,
      },
    },

    error: {
      response: '<h1>Document not found</h1>',
    },

    hooks: {
      'zod:runtime:generate': (_, method, path, probe, samples) => {
        if (path === '/pdp' && samples[0]) {
          const ai = { catcher: 'Sink in and stay a while', pick: { name: 'bestseller', category: 'Sofas' } }

          samples.push(JSON.stringify({ ...JSON.parse(samples[0]), ai }))
        }
      },
    },

    probes: {
      get: {
        ...config,

        '/browse': [
          config['/browse'] ?? [],
          {
            query: { q: suggestQuery, ...buildFilters(data?.facet_counts ?? []) },
            response: data,
          },
        ].flat(),

        '/pdp': [config['/pdp'] ?? []].flat().flatMap(probe => probe.query?.id
          ? probe
          : documentIds.map(id => defu(probe, { query: { id } }))),

        '/similar-search': [
          config['/similar-search'] ?? [],
          { query: { q: 'a' } },
          { response: { searches: [{ q: 'sofa', count: 1, hits: 1, highlighted: 'sofa' }] } },
        ].flat(),
      },

      post: {
        '/import': {
          ...upload,
          query: {
            full: 1,
            transactionId: 'import-1',
            transactionCompleted: 1,
          },
        },
      },

      patch: {
        '/update': upload,
      },

      delete: {
        '/delete': {
          body: ['PRODUCT-1002'],
          response: { num_deleted: 1 },
        },
      },
    },
  })

  // Write augmentation file to merge generated types with the batteryincluded package types
  await writeFile(join(args.outputDir, 'index.d.ts'), buildAugmentationFile(), 'utf8')
}
