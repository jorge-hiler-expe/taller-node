import { json } from 'co-body'

import { createFavoriteFor, listFavoritesOf } from '../services/favorites'
import { getUser } from '../services/session'

/** GET /_v/workshop/favorites — Master Data v2 (entity created by the builder). */
export async function listFavorites(ctx: Context, next: () => Promise<unknown>) {
  const { userId } = await getUser(ctx)

  ctx.set('Cache-Control', 'no-store')
  ctx.status = 200
  ctx.body = await listFavoritesOf(ctx, userId)

  await next()
}

/** POST /_v/workshop/favorites  body: { "skuId": "123", "note": "..." } */
export async function createFavorite(ctx: Context, next: () => Promise<unknown>) {
  const { userId } = await getUser(ctx)
  const body = await json(ctx.req)

  ctx.status = 201
  ctx.body = await createFavoriteFor(ctx, userId, body)

  await next()
}
