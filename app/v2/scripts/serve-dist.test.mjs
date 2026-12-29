import assert from 'node:assert/strict'
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createDistServer } from './serve-dist.mjs'

const publicFiles = fileURLToPath(new URL('../../../data/v2/public/', import.meta.url))

function site(t, files = {}) {
  const root = mkdtempSync(path.join(tmpdir(), 'serve-dist-'))
  t.after(() => rmSync(root, { recursive: true }))
  for (const name of ['_redirects', '_routes.json', '_worker.js']) copyFileSync(path.join(publicFiles, name), path.join(root, name))
  const pages = {
    '404.html': 'not found',
    'cs/404.html': 'nenalezeno',
    'en/index.html': 'welcome',
    'videos/clip.mp4': '0123456789',
    ...files,
  }
  for (const [name, text] of Object.entries(pages)) {
    mkdirSync(path.dirname(path.join(root, name)), { recursive: true })
    writeFileSync(path.join(root, name), text)
  }
  return root
}

test('answers like Cloudflare Pages where the browser tests depend on it', async (t) => {
  const server = await createDistServer(site(t))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const answer = async (address, headers = {}) => {
    const response = await fetch(`http://127.0.0.1:${server.address().port}${address}`, { headers, redirect: 'manual' })
    return [response.status, await response.text(), response.headers]
  }

  const [redirect, , headers] = await answer('/')
  assert.deepEqual([redirect, headers.get('location')], [302, '/en/'])
  assert.deepEqual((await answer('/en/')).slice(0, 2), [200, 'welcome'])
  assert.deepEqual((await answer('/en/missing/')).slice(0, 2), [404, 'not found'])
  assert.deepEqual((await answer('/cs/guide/missing/')).slice(0, 2), [404, 'nenalezeno'])
  assert.deepEqual((await answer('/..%2f..%2fetc/passwd')).slice(0, 2), [404, 'not found'])
  // Only the folder that _routes.json names reaches the worker and its ranges.
  assert.deepEqual((await answer('/videos/clip.mp4', { Range: 'bytes=2-4' })).slice(0, 2), [206, '234'])
  assert.deepEqual((await answer('/en/', { Range: 'bytes=2-4' })).slice(0, 2), [200, 'welcome'])
})

test('refuses Pages configuration it would not follow', async (t) => {
  await assert.rejects(createDistServer(site(t, { _redirects: '/old/* /new/:splat 301' })), /does not support this redirect/)
  await assert.rejects(createDistServer(site(t, { _headers: '/*\n  X-Test: 1' })), /does not support a _headers file/)
})
