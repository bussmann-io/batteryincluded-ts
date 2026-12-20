<p align="center">
  <picture>
    <img src="https://batteryincluded.ai/images/logo-header.webp" alt="BatteryIncluded" width="290">
  </picture>
</p>

# 🔋 BatteryIncluded TypeScript SDK

[![Github Actions][github-actions-src]][github-actions-href]
[![NPM version][npm-version-src]][npm-version-href]
[![NPM last update][npm-last-update-src]][npm-last-update-href]
[![License][license-src]][license-href]

An unofficial TypeScript SDK for [BatteryIncluded](https://batteryincluded.ai), the AI-infrastructure for E-Commerce search.
Provides type-safe access to the BatteryIncluded API for search, filters, recommendations and more.

## Installation

```sh
npm install batteryincluded
```

## Usage

1. Create a .env file in the root of your project with the following content:

```
BATTERYINCLUDED_COLLECTION=your-collection-name
BATTERYINCLUDED_API_KEY=your-api-key
```

2. Run the CLI to generate types based on your collection schema:

```sh
npx batteryincluded ./path/to/output/dir
```

3. Use the client with full type safety:

```typescript
import { createClient } from 'batteryincluded'

const client = createClient({
  collection: 'your-collection-name',
  apiKey: 'your-api-key',
})

const { data, error } = await client.GET('/browse', {
  params: {
    query: {
      page: 1,
      per_page: 20,
    }
  }
})

// Fully typed response data
console.log(data)
```

> Make sure the output directory is included in your TypeScript project's `tsconfig.json` under the `include` array to ensure the generated types are available for import.

## Available Endpoints

The SDK provides type-safe access to the following BatteryIncluded API endpoints:

- `/browse`: Search endpoint for retrieving documents.
- `/highlights`: Endpoint for retrieving query highlights.
- `/suggest`: Endpoint for getting search suggestions based on a text query.
- `/recommendations`: Endpoint for getting product recommendations based on a document ID.
- `/recommendations/cart`: Endpoint for getting product recommendations based on the document IDs in a cart.
- `/pdp`: Endpoint for getting a product with its variants, AI texts and recommendations in one request. The AI texts are `null` until BatteryIncluded activates them for your collection.
- `/similar-search`: Endpoint for finding search queries that are similar to a text query.
- `/presets`: Endpoint for retrieving available search presets.
- `/import`: Endpoint for creating and updating documents.
- `/update`: Endpoint for changing single fields of existing documents.
- `/delete`: Endpoint for deleting documents by ID.

### Search Options

The generated types include the search term, paging and the filters of your collection. Filters are written as `f[field]`.

```ts
const { data } = await client.GET('/browse', {
  params: {
    query: {
      'q': 'sofa',
      'page': 2,
      'f[_product.price][from]': 100,
      'f[_product.price][till]': 500,
      'f[_product_i18n.manufacturer][]': ['Acme', 'Bright'],
    }
  }
})
```

Other options, such as sorting or the language, depend on your collection. Add them to the [probe config](#custom-probe-config) to get types for them.

### Similar Searches

`/similar-search` answers with a list of `searches`. For a single letter, it answers with an empty list instead, so check for `searches` first.

```ts
const { data } = await client.GET('/similar-search', {
  params: {
    query: {
      q: 'sofa',
    }
  }
})

const searches = data && 'searches' in data ? data.searches : []
```

### Errors

The API answers errors with an HTML page, so `error` is a text. Use `response.status` to tell errors apart.

```ts
const { data, error, response } = await client.GET('/pdp', {
  params: {
    query: {
      id: 'PRODUCT-1002',
    }
  }
})

if (error) {
  console.error(response.status, error)
}
```

### Uploading Documents

Uploads send the same requests as the official PHP SDK. They have not been tested against the live API yet.

`/import` creates the given documents or merges them into existing ones.

```ts
await client.POST('/import', {
  body: [
    { id: 'PRODUCT-1002', type: 'PRODUCT', _PRODUCT: { name: 'Sofa', price: 899 } },
  ]
})
```

With `full: 1`, it also deletes every document that is not part of the request.

```ts
await client.POST('/import', { params: { query: { full: 1 } }, body: documents })
```

Large catalogs can be split into several requests with the same `transactionId`. The request with `transactionCompleted: 1` deletes every document that was not part of them.

```ts
await client.POST('/import', { params: { query: { transactionId: 'import-1' } }, body: firstDocuments })
await client.POST('/import', { params: { query: { transactionId: 'import-1', transactionCompleted: 1 } }, body: lastDocuments })
```

`/update` changes only the given fields.

```ts
await client.PATCH('/update', {
  body: [
    { id: 'PRODUCT-1002', type: 'PRODUCT', _PRODUCT: { price: 849 } },
  ]
})
```

`/delete` removes documents by ID.

```ts
await client.DELETE('/delete', { body: ['PRODUCT-1002'] })
```

## Type Generation

The SDK includes a CLI tool that generates TypeScript types based on the responses from your BatteryIncluded collection.
This is a workaround to provide type safety for the API responses, as BatteryIncluded does not currently provide an OpenAPI schema.

In order to generate the types for these endpoints, the CLI will attempt to discover the schema by making requests to the API. The `/recommendations`, `/recommendations/cart` and `/pdp` endpoints require a document ID. If no document ID is provided via the `--recommendation-id` flag, the CLI will automatically use the first document from the `/browse` endpoint. For `/pdp`, it uses the first ten documents, because a single document rarely has every field.

The CLI only reads from your collection. It never calls `/import`, `/update` and `/delete`, their types come from examples. AI texts and similar searches have an example as well, because your collection may not have any yet.

The query used for the `/suggest` and `/similar-search` endpoints can be customized using the `--suggest-query` flag. It defaults to 'a' for `/suggest` to ensure it returns results for discovery. For `/similar-search` it defaults to 'sofa', because that endpoint needs a whole word.

### Custom Probe Config

The CLI also supports loading custom probe configurations from a `batteryincluded.config.{js,json,mjs}` file in your project. This allows you to specify additional endpoints or customize the discovery process. If no custom config is provided, the CLI will use a default configuration that includes the necessary endpoints for generating types for search, suggestions, and recommendations.

```ts
// batteryincluded.config.mjs
import { defineCodegenConfig } from 'batteryincluded'

export default defineCodegenConfig({
  '/browse': {
    query: {
      'page': 1,
      // Load more documents for better schema discovery
      'per_page': 100,
      'sort': '_product.price:asc',
      'v[locale]': 'de',
    },
  },
  '/suggest': {
    query: {
      'q': 'custom search term',
      'v[locale]': 'de',
    }
  }
})
```

If your collection has translated filters, `/suggest` needs `v[locale]`. Without it, the API answers with an error and the endpoint is missing in the generated types.

For more information on the code generator and how to customize the probe configuration, see the [AutoDisco](https://github.com/bussmann-io/autodisco) documentation.

## License

Published under the [MIT License](https://github.com/bussmann-io/batteryincluded-ts/tree/main/LICENSE).

[github-actions-src]: https://github.com/bussmann-io/batteryincluded-ts/actions/workflows/test.yml/badge.svg
[github-actions-href]: https://github.com/bussmann-io/batteryincluded-ts/actions

[npm-version-src]: https://img.shields.io/npm/v/batteryincluded/latest.svg?style=flat&colorA=18181B&colorB=31C553
[npm-version-href]: https://npmjs.com/package/batteryincluded

[npm-last-update-src]: https://img.shields.io/npm/last-update/batteryincluded.svg?style=flat&colorA=18181B&colorB=31C553
[npm-last-update-href]: https://npmjs.com/package/batteryincluded

[license-src]: https://img.shields.io/github/license/bussmann-io/batteryincluded-ts.svg?style=flat&colorA=18181B&colorB=31C553
[license-href]: https://github.com/bussmann-io/batteryincluded-ts/tree/main/LICENSE
