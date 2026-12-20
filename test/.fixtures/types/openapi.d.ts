export interface paths {
  '/browse': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get: {
      parameters: {
        query?: {
          'page'?: number
          'per_page'?: number
          'q'?: string
          'f[_product_i18n.manufacturer][]'?: string[]
          'f[_product.price][from]'?: number
          'f[_product.price][till]'?: number
        }
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        200: components['responses']['GetApiV1CollectionsDocumentsBrowseResponse']
        default: components['responses']['GetApiV1CollectionsDocumentsBrowseErrorResponse']
      }
    }
    put?: never
    post?: never
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/highlights': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        200: components['responses']['GetApiV1CollectionsDocumentsHighlightsResponse']
        default: components['responses']['GetApiV1CollectionsDocumentsHighlightsErrorResponse']
      }
    }
    put?: never
    post?: never
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/suggest': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get: {
      parameters: {
        query?: {
          q?: string
        }
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        200: components['responses']['GetApiV1CollectionsDocumentsSuggestResponse']
        default: components['responses']['GetApiV1CollectionsDocumentsSuggestErrorResponse']
      }
    }
    put?: never
    post?: never
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/recommendations': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get: {
      parameters: {
        query?: {
          id?: string
        }
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        200: components['responses']['GetApiV1CollectionsDocumentsRecommendationsResponse']
        default: components['responses']['GetApiV1CollectionsDocumentsRecommendationsErrorResponse']
      }
    }
    put?: never
    post?: never
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/recommendations/cart': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get: {
      parameters: {
        query?: {
          'ids[]'?: string[]
        }
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        200: components['responses']['GetApiV1CollectionsDocumentsRecommendationsCartResponse']
        default: components['responses']['GetApiV1CollectionsDocumentsRecommendationsCartErrorResponse']
      }
    }
    put?: never
    post?: never
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/pdp': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get: {
      parameters: {
        query?: {
          id?: string
          include?: string
        }
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        200: components['responses']['GetApiV1CollectionsDocumentsPdpResponse']
        default: components['responses']['GetApiV1CollectionsDocumentsPdpErrorResponse']
      }
    }
    put?: never
    post?: never
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/similar-search': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get: {
      parameters: {
        query?: {
          q?: string
        }
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        200: components['responses']['GetApiV1CollectionsDocumentsSimilarSearchResponse']
        default: components['responses']['GetApiV1CollectionsDocumentsSimilarSearchErrorResponse']
      }
    }
    put?: never
    post?: never
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/presets': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        200: components['responses']['GetApiV1CollectionsDocumentsPresetsResponse']
        default: components['responses']['GetApiV1CollectionsDocumentsPresetsErrorResponse']
      }
    }
    put?: never
    post?: never
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/import': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    post: {
      parameters: {
        query?: {
          full?: number
          transactionId?: string
          transactionCompleted?: number
        }
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: {
        content: {
          'application/json': components['schemas']['PostApiV1CollectionsDocumentsImportRequestBody']
        }
      }
      responses: {
        200: components['responses']['PostApiV1CollectionsDocumentsImportResponse']
        default: components['responses']['PostApiV1CollectionsDocumentsImportErrorResponse']
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/update': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    post?: never
    delete?: never
    options?: never
    head?: never
    patch: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: {
        content: {
          'application/json': components['schemas']['PatchApiV1CollectionsDocumentsUpdateRequestBody']
        }
      }
      responses: {
        200: components['responses']['PatchApiV1CollectionsDocumentsUpdateResponse']
        default: components['responses']['PatchApiV1CollectionsDocumentsUpdateErrorResponse']
      }
    }
    trace?: never
  }
  '/delete': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    post?: never
    delete: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: {
        content: {
          'application/json': components['schemas']['DeleteApiV1CollectionsDocumentsDeleteRequestBody']
        }
      }
      responses: {
        200: components['responses']['DeleteApiV1CollectionsDocumentsDeleteResponse']
        default: components['responses']['DeleteApiV1CollectionsDocumentsDeleteErrorResponse']
      }
    }
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
}
export type webhooks = Record<string, never>
export interface components {
  schemas: {
    GetApiV1CollectionsDocumentsBrowse: {
      facet_counts: ({
        counts: {
          count: number
          value: string
        }[]
        field_name: string
        stats: {
          total_values: number
        }
        /** @constant */
        type: 'ignore'
        field_label: string
        field_unit: string
      } | {
        counts: {
          count: number
          value: string
        }[]
        field_name: string
        stats: {
          total_values: number
        }
        /** @constant */
        type: 'select'
        field_label: string
        field_unit: string
      } | {
        field_name: string
        stats: {
          max: number
          min: number
        }
        /** @constant */
        type: 'range'
        field_label: string
        field_unit: string
      })[]
      found: number
      found_docs: number
      out_of: number
      page: number
      request_params: {
        collection_name: string
        first_q: string
        per_page: number
        q: string
      }
      search_time_ms: number
      hits: {
        found: number
        document: {
          _ai: {
            score: number
          }
          _common: {
            imageUrl: string
            releaseDate: string
          }
          _product: {
            id: string
            price: number
            productNumber: string[]
            shippingFree: boolean
            stock: number
            streamIds: string[]
          }
          _product_i18n: {
            categoryTree: {
              name: string
            }[]
            description: string
            manufacturer: string
            name: string
            properties: {
              Farbton: string[]
              Stoff: string[]
            }
          }
          id: string
        }
        highlight: Record<string, never>
        grouped: {
          document: {
            _ai: {
              score: number
            }
            _common: {
              imageUrl: string
              releaseDate: string
            }
            _product: {
              id: string
              price: number
              productNumber: string[]
              shippingFree: boolean
              stock: number
              streamIds: string[]
            }
            _product_i18n: {
              categoryTree: {
                name: string
              }[]
              description: string
              manufacturer: string
              name: string
              properties: {
                Farbton: string[]
                Stoff: string[]
              }
            }
            id: string
          }
          highlight: Record<string, never>
        }[]
        vector: boolean
      }[]
      extensions: unknown[]
    }
    GetApiV1CollectionsDocumentsBrowseError: string
    GetApiV1CollectionsDocumentsHighlights: {
      searches: unknown[]
      querySuggestions: string[]
    }
    GetApiV1CollectionsDocumentsHighlightsError: string
    GetApiV1CollectionsDocumentsSuggest: ({
      /** @constant */
      kind: 'document'
      found: number
      llm: boolean
      hits: {
        highlighted: {
          _common_i18n: {
            url: string
          }
          _history: {
            salesCount: number
          }
          _product: {
            id: string
            price: number
            productNumber: string[]
          }
          _product_i18n: {
            categories: string[]
            categoryTree: {
              name: string
            }[]
            description: string
            manufacturer: string
            name: string
            properties: {
              Farbgruppe: string[]
            }
          }
          type: string
        }
      }[]
    } | {
      /** @constant */
      kind: 'facet._product_i18n.categoryTree.name'
      found: number
      field_name: string
      hits: {
        count: number
        highlighted: string
        value: string
      }[]
    } | {
      /** @constant */
      kind: 'query-completion'
      hits: {
        value: string
        highlighted: string
        score: number
        source: string
      }[]
    })[]
    GetApiV1CollectionsDocumentsSuggestError: string
    GetApiV1CollectionsDocumentsRecommendations: {
      id: string
      type: string
      score: number
      document: {
        _ai: {
          score: number
        }
        _common: {
          imageUrl: string
          releaseDate: string
        }
        _product: {
          id: string
          price: number
          productNumber: string[]
          shippingFree: boolean
          stock: number
          streamIds: string[]
        }
        _product_i18n: {
          categoryTree: {
            name: string
          }[]
          description: string
          manufacturer: string
          name: string
          properties: {
            Farbton: string[]
            Stoff?: string[]
          }
        }
        id: string
      }
    }[]
    GetApiV1CollectionsDocumentsRecommendationsError: string
    GetApiV1CollectionsDocumentsRecommendationsCart: {
      id: string
      type: string
      score: number
      document: {
        _ai: {
          score: number
        }
        _common: {
          imageUrl: string
          releaseDate: string
        }
        _product: {
          id: string
          price: number
          productNumber: string[]
          shippingFree: boolean
          stock: number
          streamIds: string[]
        }
        _product_i18n: {
          categoryTree: {
            name: string
          }[]
          description: string
          manufacturer: string
          name: string
          properties: {
            Farbton: string[]
            Stoff?: string[]
          }
        }
        id: string
      }
    }[]
    GetApiV1CollectionsDocumentsRecommendationsCartError: string
    GetApiV1CollectionsDocumentsPdp: {
      document: {
        id: string
        type: string
        _product: {
          price: number
          stock: number
        }
        _product_i18n: {
          manufacturer: string
          name: string
        }
      }
      ai: {
        catcher: null | string
        pick: null | {
          name: string
          category: string
        }
      }
      variants: {
        items: {
          id: string
          active: boolean
          label: null | string
          document: {
            id: string
            type: string
            _product: {
              price: number
              stock: number
            }
            _product_i18n: {
              manufacturer: string
              name: string
            }
          }
        }[]
      }
      recommendations: {
        related: {
          document: {
            id: string
            type: string
            _product: {
              price: number
              stock: number
            }
            _product_i18n: {
              manufacturer: string
              name: string
            }
          }
          score: number
        }[]
        also: {
          document: {
            id: string
            type: string
            _product: {
              price: number
              stock: number
            }
            _product_i18n: {
              manufacturer: string
              name: string
            }
          }
          score: number
        }[]
        together: {
          document: {
            id: string
            type: string
            _product: {
              price: number
              stock: number
            }
            _product_i18n: {
              manufacturer: string
              name: string
            }
          }
          score: number
        }[]
      }
    }
    GetApiV1CollectionsDocumentsPdpError: string
    GetApiV1CollectionsDocumentsSimilarSearch: unknown[] | {
      searches: {
        q: string
        count: number
        hits: number
        highlighted: string
      }[]
    }
    GetApiV1CollectionsDocumentsSimilarSearchError: string
    GetApiV1CollectionsDocumentsPresets: {
      id: string
      name: string
    }[]
    GetApiV1CollectionsDocumentsPresetsError: string
    PostApiV1CollectionsDocumentsImport: {
      id: string
      success: boolean
    }[]
    PostApiV1CollectionsDocumentsImportRequestBody: {
      id: string
      type: string
    }[]
    PostApiV1CollectionsDocumentsImportError: string
    PatchApiV1CollectionsDocumentsUpdate: {
      id: string
      success: boolean
    }[]
    PatchApiV1CollectionsDocumentsUpdateRequestBody: {
      id: string
      type: string
    }[]
    PatchApiV1CollectionsDocumentsUpdateError: string
    DeleteApiV1CollectionsDocumentsDelete: {
      num_deleted: number
    }
    DeleteApiV1CollectionsDocumentsDeleteRequestBody: string[]
    DeleteApiV1CollectionsDocumentsDeleteError: string
  }
  responses: {
    /** @description 200 OK */
    GetApiV1CollectionsDocumentsBrowseResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsBrowse']
      }
    }
    /** @description Error */
    GetApiV1CollectionsDocumentsBrowseErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsBrowseError']
      }
    }
    /** @description 200 OK */
    GetApiV1CollectionsDocumentsHighlightsResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsHighlights']
      }
    }
    /** @description Error */
    GetApiV1CollectionsDocumentsHighlightsErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsHighlightsError']
      }
    }
    /** @description 200 OK */
    GetApiV1CollectionsDocumentsSuggestResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsSuggest']
      }
    }
    /** @description Error */
    GetApiV1CollectionsDocumentsSuggestErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsSuggestError']
      }
    }
    /** @description 200 OK */
    GetApiV1CollectionsDocumentsRecommendationsResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsRecommendations']
      }
    }
    /** @description Error */
    GetApiV1CollectionsDocumentsRecommendationsErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsRecommendationsError']
      }
    }
    /** @description 200 OK */
    GetApiV1CollectionsDocumentsRecommendationsCartResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsRecommendationsCart']
      }
    }
    /** @description Error */
    GetApiV1CollectionsDocumentsRecommendationsCartErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsRecommendationsCartError']
      }
    }
    /** @description 200 OK */
    GetApiV1CollectionsDocumentsPdpResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsPdp']
      }
    }
    /** @description Error */
    GetApiV1CollectionsDocumentsPdpErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsPdpError']
      }
    }
    /** @description 200 OK */
    GetApiV1CollectionsDocumentsSimilarSearchResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsSimilarSearch']
      }
    }
    /** @description Error */
    GetApiV1CollectionsDocumentsSimilarSearchErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsSimilarSearchError']
      }
    }
    /** @description 200 OK */
    GetApiV1CollectionsDocumentsPresetsResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsPresets']
      }
    }
    /** @description Error */
    GetApiV1CollectionsDocumentsPresetsErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['GetApiV1CollectionsDocumentsPresetsError']
      }
    }
    /** @description 200 OK */
    PostApiV1CollectionsDocumentsImportResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['PostApiV1CollectionsDocumentsImport']
      }
    }
    /** @description Error */
    PostApiV1CollectionsDocumentsImportErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['PostApiV1CollectionsDocumentsImportError']
      }
    }
    /** @description 200 OK */
    PatchApiV1CollectionsDocumentsUpdateResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['PatchApiV1CollectionsDocumentsUpdate']
      }
    }
    /** @description Error */
    PatchApiV1CollectionsDocumentsUpdateErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['PatchApiV1CollectionsDocumentsUpdateError']
      }
    }
    /** @description 200 OK */
    DeleteApiV1CollectionsDocumentsDeleteResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['DeleteApiV1CollectionsDocumentsDelete']
      }
    }
    /** @description Error */
    DeleteApiV1CollectionsDocumentsDeleteErrorResponse: {
      headers: {
        [name: string]: unknown
      }
      content: {
        'application/json': components['schemas']['DeleteApiV1CollectionsDocumentsDeleteError']
      }
    }
  }
  parameters: never
  requestBodies: never
  headers: never
  pathItems: never
}
export type $defs = Record<string, never>
export type operations = Record<string, never>
