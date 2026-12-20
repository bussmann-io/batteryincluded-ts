import { describe, expect, it } from 'vitest'

import { createTestClient } from './.fixtures/client'

describe('similar-search endpoint', () => {
  it('echoes the query for a valid request', async () => {
    const client = createTestClient()
    const { data, error } = await client.GET('/similar-search', {
      params: { query: { q: 'sofa' } },
    })

    const searches = data && 'searches' in data ? data.searches : []

    expect(error).toBeUndefined()
    expect(searches[0]?.q).toBe('sofa')
    expect(searches[0]?.hits).toBeGreaterThan(0)
  })

  it('returns an empty list for a single letter', async () => {
    const client = createTestClient()
    const { data } = await client.GET('/similar-search', {
      params: { query: { q: 's' } },
    })

    expect(data).toEqual([])
  })

  it('errors when the query is missing', async () => {
    const client = createTestClient()
    const { data, error } = await client.GET('/similar-search', {
      params: { query: {} },
    })

    expect(data).toBeUndefined()
    expect(error).toBeDefined()
  })
})
