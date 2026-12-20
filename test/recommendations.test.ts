import { describe, expect, it } from 'vitest'

import { createTestClient } from './.fixtures/client'

describe('recommendations endpoint', () => {
  it('returns scored recommendations for a valid id', async () => {
    const client = createTestClient()
    const { data, error } = await client.GET('/recommendations', {
      params: { query: { id: 'prod-2001' } },
    })

    expect(error).toBeUndefined()
    expect(data?.length).toBeGreaterThan(0)
    expect(data?.every(item => item.score > 0 && item.document.id.length > 0)).toBe(true)
  })

  it('errors when the id is missing', async () => {
    const client = createTestClient()
    const { data, error } = await client.GET('/recommendations', {
      params: { query: {} },
    })

    expect(data).toBeUndefined()
    expect(error).toBeDefined()
  })
})

describe('cart recommendations endpoint', () => {
  it('returns scored recommendations for the products in a cart', async () => {
    const client = createTestClient()
    const { data, error, response } = await client.GET('/recommendations/cart', {
      params: { query: { 'ids[]': ['prod-1001', 'prod-1002'], 'f[_product.price][till]': 500 } },
    })

    expect(error).toBeUndefined()
    expect(data?.length).toBeGreaterThan(0)
    expect(data?.every(item => item.score > 0 && item.document.id.length > 0)).toBe(true)
    expect(new URL(response.url).search).toBe('?ids[]=prod-1001&ids[]=prod-1002&f[_product.price][till]=500')
  })

  it('errors when the cart is empty', async () => {
    const client = createTestClient()
    const { data, error } = await client.GET('/recommendations/cart', {
      params: { query: { 'ids[]': [] } },
    })

    expect(data).toBeUndefined()
    expect(error).toBeDefined()
  })
})
