import { handler } from '../../index'

const mockEvent = {
  body: JSON.stringify({
    email: 'eltonafullstack@gmail.com',
    password: 'Eajs@1996',
    confirmPassword: 'Eajs@1996',
  }),
  headers: {},
  httpMethod: 'POST',
  isBase64Encoded: false,
  path: '/signup',
}

async function run() {
  try {
    const res = await handler(mockEvent as Parameters<typeof handler>[0])
    console.log(JSON.stringify(res, null, 2))
  } catch (err) {
    console.error('err', err)
  }
}

run()