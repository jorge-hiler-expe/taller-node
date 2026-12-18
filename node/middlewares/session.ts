import { decodeSegment, getValue, readNamespaces } from '../services/session'

/**
 * GET /_v/workshop/session
 * Shows what the platform knows about the visitor, without personal data.
 */
export async function showSession(ctx: Context, next: () => Promise<unknown>) {
  const ns = await readNamespaces(ctx)
  const segment = decodeSegment(ctx.vtex.segmentToken)

  ctx.set('Cache-Control', 'no-store')
  ctx.status = 200
  ctx.body = {
    cookies: {
      vtex_session: Boolean(ctx.cookies.get('vtex_session')),
      vtex_segment: Boolean(ctx.cookies.get('vtex_segment')),
      storeAuthentication: Boolean(ctx.vtex.storeUserAuthToken),
    },
    session: ns && {
      authenticated: Boolean(getValue(ns, 'authentication.storeUserId')),
      country: getValue(ns, 'public.country'),
      postalCode: getValue(ns, 'public.postalCode'),
      regionId: getValue(ns, 'checkout.regionId'),
      channel: getValue(ns, 'store.channel'),
    },
    segment: segment && {
      channel: segment.channel,
      currencyCode: segment.currencyCode,
      cultureInfo: segment.cultureInfo,
      regionId: segment.regionId,
    },
  }

  await next()
}
