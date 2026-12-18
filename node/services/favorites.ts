import { UserInputError } from '@vtex/api'

import type { SavedFavorite } from '../typings/favorite'

const FIELDS = ['id', 'skuId', 'note', 'createdAt']
const NOTE_MAX_LENGTH = 200

export async function listFavoritesOf(
  ctx: Context,
  userId: string
): Promise<SavedFavorite[]> {
  // userId comes from the session and is in v-indexed: an efficient, scoped search
  const documents = await ctx.clients.favorites.search(
    { page: 1, pageSize: 20 },
    FIELDS,
    'createdAt DESC',
    `userId=${userId}`
  )

  return documents.map((doc) => ({
    id: String(doc.id),
    skuId: doc.skuId,
    note: doc.note,
    createdAt: doc.createdAt,
  }))
}

export async function createFavoriteFor(
  ctx: Context,
  userId: string,
  input: { skuId?: unknown; note?: unknown }
): Promise<SavedFavorite> {
  const skuId = String(input.skuId ?? '')
  const note = input.note === undefined ? undefined : String(input.note)

  if (!/^[0-9]+$/.test(skuId)) {
    throw new UserInputError('skuId must be numeric')
  }

  if (note && note.length > NOTE_MAX_LENGTH) {
    throw new UserInputError(
      `The note accepts up to ${NOTE_MAX_LENGTH} characters`
    )
  }

  const createdAt = new Date().toISOString()
  const { DocumentId } = await ctx.clients.favorites.save({
    userId,
    skuId,
    note,
    createdAt,
  })

  return { id: DocumentId, skuId, note, createdAt }
}
