import type { ClientsConfig, ParamsContext } from '@vtex/api'
import { method, Service } from '@vtex/api'

import { Clients } from './clients'
import { requireLogin } from './middlewares/auth'
import { createContact } from './middlewares/contact'
import { createFavorite, listFavorites } from './middlewares/favorites'
import { showSession } from './middlewares/session'
import { resolvers } from './resolvers'

const clients: ClientsConfig<Clients> = {
  implementation: Clients,
  options: {
    default: {
      retries: 2,
      timeout: 3000,
    },
  },
}

export default new Service<Clients, State, ParamsContext>({
  clients,
  routes: {
    // Keys match node/service.json
    session: method({ GET: [showSession] }),
    favorites: method({
      GET: [requireLogin, listFavorites],
      POST: [requireLogin, createFavorite],
    }),
    contact: method({ POST: [requireLogin, createContact] }),
  },
  graphql: {
    resolvers,
  },
})
