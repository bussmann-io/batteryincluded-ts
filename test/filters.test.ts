import { describe, expect, it } from 'vitest'

import { filterToSearchParams, searchParamsToFilter } from '../src/filters'

describe('searchParamsToFilter', () => {
  it('keeps only the filters of a page url', () => {
    const { searchParams } = new URL('https://shop.example.test/search?q=sofa&page=2&tags[]=new&v[locale]=de&f[_product.price][from]=10&f[_product_i18n.manufacturer][]=Acme&f[_product_i18n.manufacturer][]=Bright')

    expect(searchParamsToFilter(searchParams)).toEqual({
      'f[_product.price][from]': 10,
      'f[_product_i18n.manufacturer][]': ['Acme', 'Bright'],
    })
  })

  it('skips range values that are not numbers', () => {
    const searchParams = new URLSearchParams({
      'f[_product.price][from]': '',
      'f[_product.price][till]': 'cheap',
    })

    expect(searchParamsToFilter(searchParams)).toEqual({})
  })
})

describe('filterToSearchParams', () => {
  it('can be converted back to the same filter', () => {
    const filter = {
      'f[_product.price][from]': 0,
      'f[_product.price][till]': 100,
      'f[_product_i18n.manufacturer][]': ['Acme', 'Bright'],
    }

    expect(searchParamsToFilter(filterToSearchParams(filter))).toEqual(filter)
  })
})
