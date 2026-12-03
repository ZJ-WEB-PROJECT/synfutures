import { readFile, writeFile } from 'node:fs/promises'
const root = new URL('../dist/',import.meta.url)
let html = await readFile(new URL('index.html',root),'utf8')
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)]
for (const [tag,source] of scripts) {
  if (!source.startsWith('./assets/')) throw new Error(`Unexpected external script: ${source}`)
  const code=await readFile(new URL(source,root),'utf8')
  if (/\bimport\s*\(/.test(code)) throw new Error('Single-file preview must not depend on dynamic imports.')
  html=html.replace(tag,()=>`<script type="module">${code.replace(/<\/script/gi,'<\\/script')}</script>`)
}
for (const [tag,source] of [...html.matchAll(/<link\b[^>]*\bhref="([^"]+)"[^>]*>/g)]) {
  if (!source.startsWith('./assets/') || !source.endsWith('.css')) continue
  html=html.replace(tag,()=>`<style>${''}</style>`)
  const css=await readFile(new URL(source,root),'utf8')
  html=html.replace('<style></style>',()=>`<style>${css}</style>`)
}
await writeFile(new URL('index.html',root),html)
await writeFile(new URL('../../vue-preview.html',import.meta.url),html)
console.log('Wrote dist/index.html and ../vue-preview.html (self-contained Vue build).')
