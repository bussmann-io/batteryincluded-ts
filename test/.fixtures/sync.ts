import { http, HttpResponse } from 'msw'

async function acceptDocuments({ request }: { request: Request }) {
  const body = await request.text()
  const documents: { id: string }[] = body.split('\n').filter(Boolean).map(line => JSON.parse(line))

  return HttpResponse.json(documents.map(({ id }) => ({ id, success: true })))
}

export const handlers = [
  http.post('https://api.batteryincluded.io/api/v1/collections/customer.example.com/documents/import', acceptDocuments),
  http.patch('https://api.batteryincluded.io/api/v1/collections/customer.example.com/documents/update', acceptDocuments),
  http.delete<never, string[]>('https://api.batteryincluded.io/api/v1/collections/customer.example.com/documents/delete', async ({ request }) => {
    const ids = await request.json()

    return HttpResponse.json({ num_deleted: ids.length })
  }),
]
