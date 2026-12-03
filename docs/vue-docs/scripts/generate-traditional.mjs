import { readFile, writeFile } from 'node:fs/promises'
import { Converter } from 'opencc-js'
const convert = Converter({ from: 'cn', to: 'tw' })
// Converts text, preserving route IDs, group IDs, HTML tags and link destinations.
function convertValue(value, key = '') {
  if (Array.isArray(value)) return value.map(item => convertValue(item))
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k,v]) => [k, convertValue(v,k)]))
  if (typeof value !== 'string' || ['id', 'group'].includes(key)) return value
  if (key === 'html') return value.split(/(<[^>]*>)/g).map(part => part.startsWith('<') ? part : convert(part)).join('')
  return convert(value)
}
for (const folder of ['content', 'locales']) {
  const source = JSON.parse(await readFile(new URL(`../src/${folder}/zh-CN.json`, import.meta.url), 'utf8'))
  await writeFile(new URL(`../src/${folder}/zh-TW.json`, import.meta.url), JSON.stringify(convertValue(source), null, 2) + '\n')
}
console.log('Generated Traditional Chinese content and interface strings.')
