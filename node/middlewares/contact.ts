import { UserInputError } from '@vtex/api'
import { json } from 'co-body'

import { getUser } from '../services/session'

/**
 * Master Data v1 entity, created by hand in the admin (Dynamic Storage) with
 * acronym TC and fields userId, email, subject, message. Change it if you
 * use another acronym.
 */
const V1_ENTITY = 'TC'
const MESSAGE_MAX_LENGTH = 1000

/**
 * POST /_v/workshop/contact  body: { "subject": "...", "message": "..." }
 * Writes with the masterdata client of @vtex/api using the app token,
 * allowed by the ADMIN_DS policy. Returns only the id.
 */
export async function createContact(ctx: Context, next: () => Promise<unknown>) {
  const { userId, email } = await getUser(ctx)
  const { subject, message } = await json(ctx.req)

  if (!subject || !message || String(message).length > MESSAGE_MAX_LENGTH) {
    throw new UserInputError(
      `subject and message are required (message ≤ ${MESSAGE_MAX_LENGTH})`
    )
  }

  const { DocumentId } = await ctx.clients.masterdata.createDocument({
    dataEntity: V1_ENTITY,
    fields: {
      userId,
      email,
      subject: String(subject),
      message: String(message),
    },
  })

  ctx.status = 201
  ctx.body = { id: DocumentId }

  await next()
}
