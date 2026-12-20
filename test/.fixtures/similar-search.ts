import { http, HttpResponse } from 'msw'

export const handlers = [
  http.get('https://api.batteryincluded.io/api/v1/collections/customer.example.com/documents/similar-search', ({ request }) => {
    const query = new URL(request.url).searchParams.get('q')?.trim()

    if (!query) {
      return HttpResponse.html('<h1>Missing parameter</h1>', { status: 400 })
    }

    if (query.length === 1) {
      return HttpResponse.json([])
    }

    return HttpResponse.json({
      searches: [
        {
          q: query,
          count: 123,
          hits: 456,
          highlighted: 'Highlighted text',
        },
      ],
    })
  }),
]
