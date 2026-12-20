import type { Filter } from '../src/types'

import { describe, expect, it } from 'vitest'

import { createTestClient } from './.fixtures/client'

describe('browse endpoint', () => {
  it('returns documents and facets', async () => {
    const client = createTestClient()
    const { data, error } = await client.GET('/browse', {})

    expect(error).toBeUndefined()
    expect(data?.found).toBe(data?.hits.length)
    expect(data?.hits.every(hit => hit.document.id.length > 0)).toBe(true)
    expect(data?.facet_counts.map(facet => facet.field_name)).toContain('_product_i18n.manufacturer')
  })

  it('echoes pagination parameters back in the request params', async () => {
    const client = createTestClient()
    const { data } = await client.GET('/browse', {
      params: { query: { q: 'sofa', page: 2, per_page: 5 } },
    })

    expect(data?.page).toBe(2)
    expect(data?.request_params.per_page).toBe(5)
    expect(data?.request_params.q).toBe('sofa')
  })

  it('accepts a search term without any other option', async () => {
    const client = createTestClient()
    const { data } = await client.GET('/browse', {
      params: { query: { q: 'sofa' } },
    })

    expect(data?.request_params.q).toBe('sofa')
  })

  it('sends sorting, preset, filters and language', async () => {
    const client = createTestClient()
    const { response } = await client.GET('/browse', {
      params: {
        query: {
          'sort': '_product.price:asc',
          'preset': 'preset-1',
          'f[_product.price][from]': 100,
          'f[_product_i18n.manufacturer][]': ['Acme', 'Bright'],
          'v[locale]': 'de',
        },
      },
    })

    expect(decodeURIComponent(new URL(response.url).search)).toBe(
      '?sort=_product.price:asc&preset=preset-1&f[_product.price][from]=100&f[_product_i18n.manufacturer][]=Acme&f[_product_i18n.manufacturer][]=Bright&v[locale]=de',
    )
  })

  it('accepts a filter on its own', async () => {
    const client = createTestClient()
    const filter: Filter = { 'f[_product.price][from]': 100 }
    const { response } = await client.GET('/browse', { params: { query: filter } })

    expect(new URL(response.url).search).toBe('?f[_product.price][from]=100')
  })
})
