import { connect } from 'node:net'
import { expect, test } from '@playwright/test'

// A browser that closes a page drops its open requests. The web server of these
// tests must survive that, or every later test fails on a refused connection.
test('the web server keeps answering after clients disconnect mid-response', async ({ baseURL, request }) => {
  const { hostname, port } = new URL(baseURL!)
  const path = '/videos/modules-en.mp4'
  const size = (await (await request.get(path)).body()).byteLength

  const disconnect = () =>
    new Promise<number>((resolve, reject) => {
      const socket = connect(Number(port), hostname, () => {
        socket.write(`GET ${path} HTTP/1.1\r\nHost: ${hostname}:${port}\r\n\r\n`)
      })
      socket.once('error', reject)
      socket.once('data', (chunk) => {
        socket.resetAndDestroy()
        resolve(chunk.length)
      })
    })

  for (let round = 0; round < 5; round += 1) {
    const received = await Promise.all(Array.from({ length: 8 }, disconnect))
    for (const bytes of received) expect(bytes).toBeLessThan(size)
    expect((await request.get('/en/')).status()).toBe(200)
  }
})
