import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')

// Vendored brand rasters must stay byte-identical to their approved source.
const approved = {
  'data/v2/public/guide-assets/mattycus-idle.png':
    '5ea4b58dececcac9aad2d83000734e551320bd043c6a1e6358b3a5559a48b5bc',
  'data/v2/public/app-stones/knowledgebase-96.png':
    'e6115fbf150bb629bfd12153e1d9413218c07bdfa64c5f98637306d095fca00f',
  'data/v2/public/app-stones/content-96.png':
    '60191f22282d814e2015177872f803597f7035ee1b2b740919e4f2c946ec0878',
  'data/v2/public/app-stones/mission-control-96.png':
    'ad71afdee9373bca5951721e7e7d79b6ef47cae28ee4e4017c44e840f5e50b97',
  'data/v2/public/app-stones/deals-96.png':
    '90f06d94f99c6a978b2fa4e6456cc2d2fee9be4ad15692efe744edab5b5f8db9',
  'data/v2/public/app-stones/brainstorm-96.png':
    'd70c889fb557e72b9d369e0357a565499d2344c0afbfcb4ccddc4bf149447b7c',
}

for (const [file, digest] of Object.entries(approved)) {
  test(`${file} matches the approved design-system digest`, async () => {
    const bytes = await readFile(path.join(root, file))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest)
  })
}
