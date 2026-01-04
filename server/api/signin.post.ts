import { randomBytes } from 'node:crypto'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!(
    body.email === 'test@gmail.com' &&
    body.password === 'test1234'
  )) {
    return createError({ statusCode: 403, statusMessage: 'Unauthorized' })
  }

  const csrfToken = randomBytes(32).toString('hex');
  const csrfExpiresAt = Date.now() + 1000 * 5

  await setUserSession(event, {
    user: {
      id: 1
    },
    secure: {
      csrfToken,
      csrfExpiresAt
    },
    loggedInAt: new Date()
  })

  return {
    csrfToken
  }
})
