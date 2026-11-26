import { readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { updatesSchema } from '../src/lib/updates.mjs'

const argument = process.argv[2]
const optional = argument === '--if-configured'
const input = (optional ? undefined : argument) ?? process.env.APPROVED_CONTENT_FEED_URL
if (optional && !input) process.exit(0)
if (optional && !/^https:\/\//i.test(input)) throw new Error('APPROVED_CONTENT_FEED_URL must be an HTTPS URL.')
if (!input) throw new Error('Provide an approved HTTPS JSON feed URL or a local JSON file.')
let raw
if (/^https:\/\//i.test(input)) {
 const response = await fetch(input, {
  headers: { accept: 'application/json' },
  redirect: 'error',
  signal: AbortSignal.timeout(15000),
 })
 if (!response.ok) throw new Error('Approved content feed returned HTTP ' + response.status)
 raw = await response.text()
} else {
 raw = await readFile(input,'utf8')
}
const data = updatesSchema.parse(JSON.parse(raw.replace(/^\uFEFF/,'')))
const target = new URL('../src/content/updates.json',import.meta.url)
const temporary = new URL('./updates-' + randomUUID() + '.tmp',target)
try {
 await writeFile(temporary, JSON.stringify(data,null,2) + '\n', { flag:'wx' })
 await rename(temporary,target)
} catch (error) {
 await unlink(temporary).catch(() => {})
 throw error
}
console.log(`Imported ${data.mobile.length} mobile updates, ${data.automobiles.length} automobile updates, and ${data.movies.length} movie releases.`)
