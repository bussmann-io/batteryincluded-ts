import { http, HttpResponse } from 'msw'

function createDocument(input: { id: string, name: string, price: number }) {
  return {
    id: input.id,
    type: 'product',
    _product: {
      price: input.price,
      stock: 12,
    },
    _product_i18n: {
      manufacturer: 'Acme Furnishings',
      name: input.name,
    },
  }
}

const sofa = createDocument({ id: 'prod-1001', name: 'Sample Lounge Sofa', price: 899 })
const lamp = createDocument({ id: 'prod-1002', name: 'Sample Reading Lamp, black', price: 129 })
const whiteLamp = createDocument({ id: 'prod-1003', name: 'Sample Reading Lamp, white', price: 139 })
const recommendation = { document: createDocument({ id: 'prod-2001', name: 'Sample Side Table', price: 129 }), score: 0.91 }

const products = [
  {
    document: sofa,
    variants: {
      items: [
        { id: sofa.id, active: true, label: null, document: sofa },
      ],
    },
    recommendations: { related: [recommendation], also: [], together: [] },
  },
  {
    document: lamp,
    variants: {
      items: [
        { id: lamp.id, active: true, label: 'Black', document: lamp },
        { id: whiteLamp.id, active: false, label: 'White', document: whiteLamp },
      ],
    },
    recommendations: { related: [recommendation], also: [recommendation], together: [recommendation] },
  },
]

export const handlers = [
  http.get('https://api.batteryincluded.io/api/v1/collections/customer.example.com/documents/pdp', ({ request }) => {
    const searchParams = new URL(request.url).searchParams
    const include = searchParams.get('include')?.split(',') ?? ['variants', 'recommendations']
    const product = products.find(({ document }) => document.id === searchParams.get('id'))

    if (!product) {
      return HttpResponse.html('<h1>Document not found</h1>', { status: 404 })
    }

    return HttpResponse.json({
      document: product.document,
      ai: { catcher: null, pick: null },
      ...include.includes('variants') && { variants: product.variants },
      ...include.includes('recommendations') && { recommendations: product.recommendations },
    })
  }),
]
