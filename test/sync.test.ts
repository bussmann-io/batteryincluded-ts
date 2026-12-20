import { describe, expect, it } from 'vitest'

import { createTestClient } from './.fixtures/client'

const documentsUrl = 'https://api.batteryincluded.io/api/v1/collections/customer.example.com/documents'

const documents = [
  { id: 'PRODUCT-1', type: 'PRODUCT', _PRODUCT: { name: 'Sofa', price: 899 } },
  { id: 'BLOG-1', type: 'BLOG', _BLOG: { title: 'Café / News' } },
]

function createRecordingClient() {
  const client = createTestClient()
  const requests: Request[] = []

  client.use({
    onRequest({ request }) {
      requests.push(request.clone())
    },
  })

  return { client, requests }
}

describe('import endpoint', () => {
  it('sends one JSON line per document', async () => {
    const { client, requests } = createRecordingClient()
    const { data, error } = await client.POST('/import', { body: documents })

    expect(error).toBeUndefined()
    expect(data).toEqual([
      { id: 'PRODUCT-1', success: true },
      { id: 'BLOG-1', success: true },
    ])

    expect(requests[0]?.method).toBe('POST')
    expect(requests[0]?.url).toBe(`${documentsUrl}/import`)
    expect(requests[0]?.headers.get('Content-Type')).toBe('application/x-ndjson')
    expect(requests[0]?.headers.get('X-BI-API-KEY')).toBe('test-api-key')
    expect(await requests[0]?.text()).toBe([
      '',
      '{"id":"PRODUCT-1","type":"PRODUCT","_PRODUCT":{"name":"Sofa","price":899}}',
      '{"id":"BLOG-1","type":"BLOG","_BLOG":{"title":"Café / News"}}',
      '',
    ].join('\n'))
  })

  it('marks a full import', async () => {
    const { client, requests } = createRecordingClient()
    await client.POST('/import', { params: { query: { full: 1 } }, body: documents })

    expect(requests[0]?.url).toBe(`${documentsUrl}/import?full=1`)
  })

  it('completes a batched full import only with the last batch', async () => {
    const { client, requests } = createRecordingClient()
    await client.POST('/import', { params: { query: { transactionId: 'tx 1&full=1' } }, body: documents })
    await client.POST('/import', { params: { query: { transactionId: 'tx 1&full=1', transactionCompleted: 1 } }, body: documents })

    expect(requests.map(request => request.url)).toEqual([
      `${documentsUrl}/import?transactionId=tx%201%26full%3D1`,
      `${documentsUrl}/import?transactionId=tx%201%26full%3D1&transactionCompleted=1`,
    ])
  })
})

describe('update endpoint', () => {
  it('sends one JSON line per changed document', async () => {
    const { client, requests } = createRecordingClient()
    const { data, error } = await client.PATCH('/update', {
      body: [{ id: 'PRODUCT-1', type: 'PRODUCT', _PRODUCT: { price: 849 } }],
    })

    expect(error).toBeUndefined()
    expect(data?.every(result => result.success)).toBe(true)

    expect(requests[0]?.method).toBe('PATCH')
    expect(requests[0]?.url).toBe(`${documentsUrl}/update`)
    expect(requests[0]?.headers.get('Content-Type')).toBe('application/x-ndjson')
    expect(await requests[0]?.text()).toBe('\n{"id":"PRODUCT-1","type":"PRODUCT","_PRODUCT":{"price":849}}\n')
  })
})

describe('delete endpoint', () => {
  it('sends the document ids as a JSON array', async () => {
    const { client, requests } = createRecordingClient()
    const { data, error } = await client.DELETE('/delete', { body: ['PRODUCT-1', 'BLOG-1'] })

    expect(error).toBeUndefined()
    expect(data?.num_deleted).toBe(2)

    expect(requests[0]?.method).toBe('DELETE')
    expect(requests[0]?.url).toBe(`${documentsUrl}/delete`)
    expect(requests[0]?.headers.get('Content-Type')).toBe('application/json')
    expect(await requests[0]?.text()).toBe('["PRODUCT-1","BLOG-1"]')
  })
})
