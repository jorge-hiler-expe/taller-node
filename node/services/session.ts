import { AuthenticationError } from '@vtex/api'

const SESSION_COOKIE = 'vtex_session'

/** Keys we ask the Session Manager for: always explicit, never "*". */
const SESSION_KEYS = [
  'authentication.storeUserId',
  'authentication.storeUserEmail',
  'public.country',
  'public.postalCode',
  'checkout.regionId',
  'store.channel',
]

interface SessionValue {
  value?: string
}

type Namespaces = Record<
  string,
  Record<string, SessionValue | undefined> | undefined
>

export async function readNamespaces(ctx: Context): Promise<Namespaces | null> {
  const cookie = ctx.cookies.get(SESSION_COOKIE)

  if (!cookie) {
    return null
  }

  // The session client forwards the cookie to the Session Manager:
  // the session we read is the shopper's own.
  const { sessionData } = await ctx.clients.session.getSession(
    cookie,
    SESSION_KEYS
  )

  return (sessionData?.namespaces ?? {}) as Namespaces
}

export function getValue(ns: Namespaces | null, path: string): string | null {
  const [namespace, key] = path.split('.')

  return ns?.[namespace]?.[key]?.value ?? null
}

/** vtex_segment is base64-encoded JSON: encoded, not encrypted. */
export function decodeSegment(token?: string): Record<string, unknown> | null {
  if (!token) {
    return null
  }

  try {
    return JSON.parse(Buffer.from(token, 'base64').toString('utf8'))
  } catch {
    return null
  }
}

/**
 * Identifies the shopper from the session. Without login, it stops with 401.
 * The userId never comes from the body or a parameter: nobody can read
 * someone else's data.
 */
export async function getUser(ctx: Context): Promise<SessionUser> {
  if (ctx.state.user) {
    return ctx.state.user
  }

  const ns = await readNamespaces(ctx)
  const userId = getValue(ns, 'authentication.storeUserId')

  if (!userId) {
    throw new AuthenticationError('You must log in to the store')
  }

  const user = {
    userId,
    email: getValue(ns, 'authentication.storeUserEmail') ?? undefined,
  }

  ctx.state.user = user

  return user
}
