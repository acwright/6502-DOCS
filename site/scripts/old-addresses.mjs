// The last step of npm run generate. A page at every address of the guide this site replaced (data/old-addresses.json),
// which sends the reader to its place here, with any #heading kept. GitHub Pages has no redirects, so each is a small file.
// Stops the build if an address goes nowhere.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const site = fileURLToPath(new URL('..', import.meta.url))
const out = join(site, '.output/public')
const read = (file) => JSON.parse(readFileSync(join(site, 'data', file), 'utf8'))
const { moved, movedCards, pages, v1, v1Cards } = read('old-addresses.json')
const machines = read('machines.json')
const perMachine = new Set(read('contents.json').flatMap((s) => s.pages).filter((p) => p.machines && p.path !== '/').map((p) => p.path))

const served = (path) => existsSync(join(out, path === '/' ? 'index.html' : path.endsWith('.html') ? path : `${path}.html`))

// `bios` is 1 for an address of the BIOS 1.6 guide: its reader has that line, so the site is set to it.
function stub(target, { bios } = {}) {
  const own = perMachine.has(target)
  const plain = own ? `/${machines.home}${target}` : target
  if (!plain.startsWith('https:') && !served(plain)) throw new Error(`data/old-addresses.json: there is no ${plain}`)
  const go = `(function(){var k='ac6502docs',c={},t=${JSON.stringify(plain)};try{c=JSON.parse(localStorage[k]||'{}')}catch(e){}
${bios ? `c.bios=${bios};try{localStorage[k]=JSON.stringify(c)}catch(e){}\n` : ''}${own ? `if(${JSON.stringify(machines.order)}.indexOf(c.machine)>=0)t='/'+c.machine+${JSON.stringify(target)};\n` : ''}location.replace(t+location.hash)})()`
  return `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AC6502 Docs</title>
<link rel="canonical" href="${plain.startsWith('https:') ? plain : `https://docs.ac6502.org${plain}`}">
<script>${go}</script>
<noscript><meta http-equiv="refresh" content="0; url=${plain}"></noscript>
</head>
<body><p>This page is now at <a href="${plain}">${plain.replace('https://', '')}</a>.</p></body>
</html>
`
}

let made = 0
function put(path, text) {
  const file = join(out, path.endsWith('/') ? `${path}index.html` : path.endsWith('.html') ? path : `${path}.html`)
  if (existsSync(file)) throw new Error(`${path} is a page of this site, so it can't be an old address too`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, text)
  made++
}

const bare = (path) => (path === '/' ? path : path.replace(/\/$/, ''))
for (const path of pages) {
  const target = moved[path] ?? bare(path)
  // Still here, at the same address.
  if (target === path && !perMachine.has(target)) {
    if (!served(target)) throw new Error(`data/old-addresses.json: ${path} went nowhere`)
    continue
  }
  put(path, stub(target))
}
for (const path of v1) put(`/v1${path}`, stub(moved[path] ?? bare(path), { bios: 1 }))
for (const card of v1Cards) put(`/v1/cards/${card}.html`, stub(`/cards/${movedCards[card] ?? card}.html`, { bios: 1 }))
cpSync(join(out, 'schematics'), join(out, 'v1/schematics'), { recursive: true })

// /ace is a page and /ace/setting-up is in a folder, so /ace/ needs a page of its own to go to /ace.
function folders(dir = '') {
  for (const name of readdirSync(join(out, dir))) {
    const path = `${dir}/${name}`
    if (!statSync(join(out, path)).isDirectory() || path === '/v1') continue
    if (existsSync(join(out, `${path}.html`)) && !existsSync(join(out, path, 'index.html'))) put(`${path}/`, stub(path))
    folders(path)
  }
}
folders()
console.log(`${made} old addresses answered`)
