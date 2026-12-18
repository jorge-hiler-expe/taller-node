import { createFavoriteFor, listFavoritesOf } from '../services/favorites'
import { getUser } from '../services/session'

/** The resolvers reuse the same services as the REST routes. */
export const resolvers = {
  Query: {
    async myFavorites(_: unknown, __: unknown, ctx: Context) {
      const { userId } = await getUser(ctx)

      return listFavoritesOf(ctx, userId)
    },
  },
  Mutation: {
    async addFavorite(
      _: unknown,
      args: { skuId: string; note?: string },
      ctx: Context
    ) {
      const { userId } = await getUser(ctx)

      return createFavoriteFor(ctx, userId, args)
    },
  },
}
