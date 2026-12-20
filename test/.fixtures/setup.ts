import { setupServer } from 'msw/node'
import { afterAll, afterEach, beforeAll } from 'vitest'

import { handlers as browseHandlers } from './browse'
import { handlers as highlightsHandlers } from './highlights'
import { handlers as pdpHandlers } from './pdp'
import { handlers as presetsHandlers } from './presets'
import { handlers as recommendationsHandlers } from './recommendations'
import { handlers as similarSearchHandlers } from './similar-search'
import { handlers as suggestHandlers } from './suggest'
import { handlers as syncHandlers } from './sync'

const server = setupServer(
  ...browseHandlers,
  ...highlightsHandlers,
  ...pdpHandlers,
  ...presetsHandlers,
  ...recommendationsHandlers,
  ...similarSearchHandlers,
  ...suggestHandlers,
  ...syncHandlers,
)

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
