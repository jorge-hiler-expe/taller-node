/** Document stored in Master Data v2 (masterdata/favorite/schema.json). */
export interface Favorite {
  id?: string
  userId: string
  skuId: string
  note?: string
  createdAt: string
}

/** What the API returns: never the userId. */
export interface SavedFavorite {
  id: string
  skuId: string
  note?: string
  createdAt: string
}
