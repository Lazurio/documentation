// Serves the built site to the browser tests. `wrangler pages dev` sometimes
// ended in the middle of a run, and every later test then failed on a refused
// connection (issue 73).
//
// Only what the tests rely on is copied from Cloudflare Pages: exact redirects,
// folder pages, the closest 404.html, the response headers, and the site's own
// worker on the paths that _routes.json gives it. Two differences are stricter:
// a page address without its final slash is a 404 here, not a redirect, and a
// redirect pattern or a _headers file stops the server at the start. The
// deployed site is checked by smoke:production.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
}

function readRedirects(root) {
  const redirects = new Map()
  for (const line of readFileSync(path.join(root, '_redirects'), 'utf8').split('\n')) {
    const rule = line.trim()
    if (rule === '' || rule.startsWith('#')) continue
    const [from, to, status, ...rest] = rule.split(/\s+/)
    if (!/^\/[^*:]*$/.test(from) || !/^30[1278]$/.test(status) || rest.length > 0) {
      throw new Error(`The browser test server does not support this redirect: ${rule}`)
    }
    redirects.set(from, { status: Number(status), headers: { Location: to } })
  }
  return redirects
}

function readWorkerRoutes(root) {
  const { include, exclude } = JSON.parse(readFileSync(path.join(root, '_routes.json'), 'utf8'))
  const matches = (pathname) => (route) =>
    route.endsWith('*') ? pathname.startsWith(route.slice(0, -1)) : pathname === route
  return (pathname) => include.some(matches(pathname)) && !exclude.some(matches(pathname))
}

export async function createDistServer(root) {
  if (existsSync(path.join(root, '_headers'))) {
    throw new Error('The browser test server does not support a _headers file.')
  }
  const redirects = readRedirects(root)
  const runsWorker = readWorkerRoutes(root)
  // Loaded by its text: the folder it ships in need not mark it as a module.
  const source = readFileSync(path.join(root, '_worker.js')).toString('base64')
  const { default: worker } = await import(`data:text/javascript;base64,${source}`)
  // Only a file listed here is ever read, so no address can leave the folder.
  const files = new Set(
    readdirSync(root, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => `/${path.relative(root, path.join(entry.parentPath, entry.name))}`),
  )

  async function answerFile(request) {
    const pathname = decodeURIComponent(new URL(request.url).pathname)
    let file = pathname.endsWith('/') ? `${pathname}index.html` : pathname
    let status = 200
    if (!files.has(file)) {
      status = 404
      let folder = path.posix.dirname(file)
      while (folder !== '/' && !files.has(`${folder}/404.html`)) folder = path.posix.dirname(folder)
      file = path.posix.join(folder, '404.html')
    }
    const body = await readFile(path.join(root, file))
    return new Response(request.method === 'HEAD' ? null : body, {
      status,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': status === 200 ? 'public, max-age=0, must-revalidate' : 'no-store',
        'Content-Type': contentTypes[path.extname(file)] ?? 'application/octet-stream',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  }

  async function answer(request) {
    const { pathname } = new URL(request.url)
    const redirect = redirects.get(pathname)
    if (redirect) return new Response(null, redirect)
    if (runsWorker(pathname)) return worker.fetch(request, { ASSETS: { fetch: answerFile } })
    return answerFile(request)
  }

  return createServer(async (incoming, outgoing) => {
    try {
      const response = await answer(
        new Request(`http://${incoming.headers.host}${incoming.url}`, {
          method: incoming.method,
          headers: incoming.headers,
        }),
      )
      const body = Buffer.from(await response.arrayBuffer())
      // Node drops what a disconnected client no longer reads.
      outgoing.writeHead(response.status, Object.fromEntries(response.headers)).end(body)
    } catch (error) {
      console.error(incoming.method, incoming.url, error)
      if (!outgoing.headersSent) outgoing.writeHead(500)
      outgoing.end()
    }
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [root, port] = process.argv.slice(2)
  const server = await createDistServer(path.resolve(root))
  server.listen(Number(port), '127.0.0.1')
}
