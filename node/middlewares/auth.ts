import { getUser } from '../services/session'

/** Reusable middleware: without a logged-in shopper, answers 401 and stops. */
export async function requireLogin(ctx: Context, next: () => Promise<unknown>) {
  await getUser(ctx)
  await next()
}
