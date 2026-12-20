import { readFile } from 'node:fs/promises'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { codegen } from '../src/cli/actions/codegen'

interface GeneratedSchema {
  paths: Record<string, Record<string, {
    parameters?: { in: string, name: string, schema: { type: string } }[]
    responses: Record<string, unknown>
  }>>
  components: { schemas: Record<string, unknown> }
}

describe('codegen', () => {
  let requests: Request[]
  let schema: GeneratedSchema

  beforeAll(async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')

    await codegen({
      outputDir: 'test/.artifacts',
      collection: 'customer.example.com',
      apiKey: 'test-api-key',
      suggestQuery: 'a',
    })

    requests = fetchSpy.mock.calls.map(args => new Request(...args))
    schema = JSON.parse(await readFile('test/.artifacts/openapi/schema.json', 'utf8'))

    fetchSpy.mockRestore()
  })

  it('generates OpenAPI types correctly', () => {
    expect(Object.entries(schema.paths).map(([path, operations]) => `${Object.keys(operations)} ${path}`)).toEqual([
      'get /browse',
      'get /highlights',
      'get /suggest',
      'get /recommendations',
      'get /recommendations/cart',
      'get /pdp',
      'get /similar-search',
      'get /presets',
      'post /import',
      'patch /update',
      'delete /delete',
    ])
  })

  it('only reads from the API', () => {
    expect(requests).not.toHaveLength(0)
    expect(requests.filter(request => request.method !== 'GET')).toEqual([])
  })

  it('types the search options with the filters of the collection', () => {
    const parameters = schema.paths['/browse']?.get?.parameters ?? []
    const query = parameters.filter(parameter => parameter.in === 'query')

    expect(Object.fromEntries(query.map(({ name, schema }) => [name, schema.type]))).toEqual({
      'page': 'number',
      'per_page': 'number',
      'q': 'string',
      'f[_product_i18n.manufacturer][]': 'array',
      'f[_product.price][from]': 'number',
      'f[_product.price][till]': 'number',
    })
  })

  it('types the filters without sending them', () => {
    expect(requests.filter(request => decodeURIComponent(request.url).includes('f['))).toEqual([])
  })

  it('types the product page from several products and with AI texts', () => {
    expect(schema.components.schemas.GetApiV1CollectionsDocumentsPdp).toMatchObject({
      properties: {
        ai: {
          properties: {
            catcher: { type: ['null', 'string'] },
            pick: { anyOf: [{ type: 'null' }, { properties: { name: { type: 'string' }, category: { type: 'string' } } }] },
          },
        },
        variants: { properties: { items: { items: { properties: { label: { type: ['null', 'string'] } } } } } },
        recommendations: {
          properties: {
            also: { items: { properties: { score: { type: 'number' } } } },
            together: { items: { properties: { score: { type: 'number' } } } },
          },
        },
      },
    })
  })

  it('types similar searches as an object and the answer to a single letter as a list', () => {
    expect(schema.components.schemas.GetApiV1CollectionsDocumentsSimilarSearch).toMatchObject({
      anyOf: [
        { type: 'array', items: {} },
        { properties: { searches: { items: { required: ['q', 'count', 'hits', 'highlighted'] } } } },
      ],
    })
  })

  it('types errors as text', () => {
    expect(Object.keys(schema.paths['/pdp']?.get?.responses ?? {})).toEqual(['200', 'default'])
    expect(schema.components.schemas.GetApiV1CollectionsDocumentsPdpError).toEqual({ type: 'string' })
  })
})
