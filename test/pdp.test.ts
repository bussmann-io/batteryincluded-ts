import { describe, expect, it } from 'vitest'

import { createTestClient } from './.fixtures/client'

describe('pdp endpoint', () => {
  it('returns the product with its variants and recommendations', async () => {
    const client = createTestClient()
    const { data, error } = await client.GET('/pdp', {
      params: { query: { id: 'prod-1002' } },
    })

    expect(error).toBeUndefined()
    expect(data?.document.id).toBe('prod-1002')
    expect(data?.variants.items.map(({ label }) => label)).toEqual(['Black', 'White'])
    expect(data?.recommendations.together[0]?.document.id).toBe('prod-2001')
  })

  it('returns no AI texts until they are activated for the collection', async () => {
    const client = createTestClient()
    const { data } = await client.GET('/pdp', {
      params: { query: { id: 'prod-1001' } },
    })

    expect(data?.ai.catcher).toBeNull()
    expect(data?.ai.pick?.name).toBeUndefined()
  })

  it('returns only the requested blocks', async () => {
    const client = createTestClient()
    const { data } = await client.GET('/pdp', {
      params: { query: { 'id': 'prod-1001', 'include': 'variants', 'v[locale]': 'de' } },
    })

    expect(Object.keys(data ?? {})).toEqual(['document', 'ai', 'variants'])
  })

  it('errors when the product is unknown', async () => {
    const client = createTestClient()
    const { data, error, response } = await client.GET('/pdp', {
      params: { query: { id: 'unknown' } },
    })

    expect(data).toBeUndefined()
    expect(error).toBe('<h1>Document not found</h1>')
    expect(response.status).toBe(404)
  })
})
