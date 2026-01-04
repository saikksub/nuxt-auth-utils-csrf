export default defineEventHandler(async (event) => {
  const { user, secure } = await getUserSession(event)

  if (!user) {
    return createError({ statusCode: 403, statusMessage: 'Unauthorized' })
  }


  const csrfToken = await event.node.req.headers?.['x-csrf-token']

  if (
    Date.now() > secure.csrfExpiresAt ||
    csrfToken !== secure.csrfToken
  ) {
    return createError({ statusCode: 403, statusMessage: 'Unauthorized. Invalid token' })
  }

  return {
    message: 'hello'
  }
})
