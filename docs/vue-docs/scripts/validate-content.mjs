import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { LANGUAGES } from '../src/config.js'
function keys(value,prefix='') { return Object.entries(value).flatMap(([key,item])=>typeof item==='object'?keys(item,`${prefix}${key}.`):[prefix+key]).sort() }
let baseline, uiKeys
for (const {code} of LANGUAGES) {
  const pages=JSON.parse(await readFile(new URL(`../src/content/${code}.json`,import.meta.url),'utf8'))
  const ui=JSON.parse(await readFile(new URL(`../src/locales/${code}.json`,import.meta.url),'utf8'))
  const ids=new Set(pages.map(page=>page.id))
  assert.equal(ids.size,pages.length,`${code}: duplicate page ID`)
  assert.ok(pages.length > 0,`${code}: empty chapter set`)
  if (uiKeys) assert.deepEqual(keys(ui),uiKeys,`${code}: missing interface translations`)
  else uiKeys=keys(ui)
  const shape=pages.map(page=>({id:page.id,group:page.group,sections:page.sections.length}))
  if (baseline) assert.deepEqual(shape,baseline,`${code}: translated chapter or section missing`)
  else baseline=shape
  for (const page of pages) {
    assert.ok(page.title.trim()&&page.sections.length>=3,`${code}/${page.id}: missing content`)
    assert.ok(ui.groups[page.group],`${code}/${page.id}: missing group label`)
    for (const section of page.sections) {
      assert.ok(section.title.trim()&&section.html.trim(),`${code}/${page.id}: empty section`)
      assert.ok(!/<(?:script|iframe|form)\b|\bon\w+\s*=/i.test(section.html),`${code}/${page.id}: unsafe HTML`)
      if (code==='en') assert.ok(!/[\u3400-\u9fff]/u.test(section.title+section.html),`en/${page.id}: untranslated text`)
      for (const match of section.html.matchAll(/href="#([a-z0-9-]+?)(?:--(\d+))?"/g)) {
        assert.ok(ids.has(match[1]),`${code}/${page.id}: broken internal link ${match[1]}`)
        if (match[2]!==undefined) assert.ok(Number(match[2])<pages.find(p=>p.id===match[1]).sections.length)
      }
      assert.ok(!/待确认|待填写|待补充|待填入/.test(section.html),`${code}/${page.id}: editorial placeholder`)
    }
  }
  console.log(`${code}: ${pages.length} chapters, ${pages.reduce((sum,p)=>sum+p.sections.length,0)} sections, complete interface translations and valid links.`)
}
