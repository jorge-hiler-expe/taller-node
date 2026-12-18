import { IOClients } from '@vtex/api'
import { masterDataFor } from '@vtex/clients'

import type { Favorite } from '../typings/favorite'

/**
 * IOClients already brings ready-made clients: session, masterdata, apps, vbase...
 * Here we only add the typed client of the v2 entity that the masterdata
 * builder creates from masterdata/favorite/schema.json.
 */
export class Clients extends IOClients {
  public get favorites() {
    return this.getOrSet('favorites', masterDataFor<Favorite>('favorite'))
  }
}
