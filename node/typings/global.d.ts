import type { RecorderState, ServiceContext } from '@vtex/api'

import type { Clients } from '../clients'

declare global {
  type Context = ServiceContext<Clients, State>

  interface State extends RecorderState {
    user?: SessionUser
  }

  interface SessionUser {
    userId: string
    email?: string
  }
}
