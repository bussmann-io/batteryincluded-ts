import type { paths } from 'batteryincluded'
import type { Middleware } from 'openapi-fetch'

import createOpenAPIClient from 'openapi-fetch'

/**
 * Configuration interface for the BatteryIncluded client.
 */
export interface BatteryIncludedClientConfig {
  collection: string
  apiKey: string
}

/**
 * Builds the base URL for the API endpoint based on the provided collection name.
 *
 * @param collection Name of the collection.
 *
 * @returns The base URL for the API endpoint.
 */
export const buildBaseUrl = (collection: string) => `https://api.batteryincluded.io/api/v1/collections/${collection}/documents`

/**
 * Builds the headers for the API request.
 *
 * @param apiKey API key for authentication.
 *
 * @returns An object containing the headers for the API request.
 */
export const buildHeaders = (apiKey: string) => ({ 'X-BI-API-KEY': apiKey })

const ndjsonPaths = ['/import', '/update']

const ndjsonMiddleware: Middleware = {
  async onRequest({ request, schemaPath }) {
    if (!ndjsonPaths.includes(schemaPath)) {
      return
    }

    const documents = await request.json() as unknown[]

    request.headers.set('Content-Type', 'application/x-ndjson')

    return new Request(request, {
      body: `\n${documents.map(document => JSON.stringify(document)).join('\n')}\n`,
    })
  },
}

/**
 * Creates an OpenAPI client for interacting with the BatteryIncluded API.
 *
 * @param config Configuration object containing the collection name and API key.
 *
 * @returns A typed OpenAPI client instance for making API requests.
 */
export function createClient<customPaths extends object = paths>(config: BatteryIncludedClientConfig) {
  const client = createOpenAPIClient<customPaths>({
    baseUrl: buildBaseUrl(config.collection),
    headers: buildHeaders(config.apiKey),
  })

  client.use(ndjsonMiddleware)

  return client
}
