import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { parseHash,makeHash,localizeLinks,buildSearchIndex,searchDocuments } from '../src/navigation.js'
const read = code=>readFile(new URL(`../src/content/${code}.json`,import.meta.url),'utf8').then(JSON.parse)
const pages=await read('zh-CN')
test('switching language keeps a chapter and section shareable',()=>{
  for (const language of ['zh-CN','zh-TW','en']) {
    const route=parseHash(makeHash(language,'vaults',1),'zh-CN',pages)
    assert.deepEqual(route,{locale:language,id:'vaults',section:1})
  }
})
test('URLs override saved preferences; legacy links retain the saved language',()=>{
  assert.equal(parseHash('#/en/funding','zh-TW',pages).locale,'en')
  assert.deepEqual(parseHash('#funding--1','zh-TW',pages),{locale:'zh-TW',id:'funding',section:1})
})
test('unknown pages and invalid sections recover to valid content',()=>{
  assert.equal(parseHash('#/en/not-a-page','zh-CN',pages).id,'about')
  assert.equal(parseHash('#/en/funding/999','zh-CN',pages).section,null)
  assert.equal(parseHash('#/en/%E0%A4%A','zh-CN',pages).id,'about')
  assert.equal(parseHash('','not-a-locale',pages).locale,'zh-CN')
})
test('editorial internal links retain the selected language, including section links',()=>{
  assert.equal(localizeLinks('<a href="#vaults">Vaults</a><a href="#funding--1">Costs</a>','en'),'<a href="#/en/vaults">Vaults</a><a href="#/en/funding/1">Costs</a>')
})
test('every localized page and section survives URL round trips',async()=>{
  for (const language of ['zh-CN','zh-TW','en']) {
    const translated=await read(language)
    for (const page of translated) for(let section=0;section<page.sections.length;section++) {
      assert.deepEqual(parseHash(makeHash(language,page.id,section),'en',translated),{locale:language,id:page.id,section})
    }
  }
})
test('search works in each language, prioritizes chapter titles, and handles empty results',async()=>{
  for (const [language,term,id] of [['zh-CN','自动减仓','adl'],['zh-TW','資金費率','funding'],['en','FUNDING','funding']]) {
    const index=buildSearchIndex(await read(language))
    assert.equal(searchDocuments(index,term)[0].id,id)
    assert.equal(searchDocuments(index,'')[0].id,'about')
    assert.equal(searchDocuments(index,'zzzz-no-such-term-1234').length,0)
  }
})
test('search reads translated body text as well as titles',async()=>{
  const results=searchDocuments(buildSearchIndex(await read('en')),'depegging')
  assert.ok(results.some(result=>result.id==='settlement-assets'&&result.section===2))
})
