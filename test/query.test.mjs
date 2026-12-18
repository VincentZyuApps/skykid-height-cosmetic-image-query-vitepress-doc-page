import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { test } from 'node:test'

// 使用 Node 22 的内置类型剥离，测试与网页共用同一份解析代码。
const source = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const moduleUrl = path => 'data:text/javascript;base64,' + Buffer.from(
  stripTypeScriptTypes(source(path)).replace("'./lz4'", () => "'" + moduleUrl('../lib/offline/lz4.ts') + "'")
).toString('base64')
const api = await import(moduleUrl('../components/api.ts'))
const { parseSkyOfflineUrl, normalizeOutfitId, isEmptyOutfit } = await import(moduleUrl('../lib/offline/decoder.ts'))

test('校验自建地址并保留路径前缀', () => {
  assert.equal(api.normalizeApiBaseUrl(' http://127.0.0.1:60704/ '), api.LINES.custom.base)
  assert.equal(api.normalizeApiBaseUrl('https://example.org/sky///'), 'https://example.org/sky')
  for (const bad of ['//example.org', 'ftp://x', 'https://a:b@x', 'https://x?a', 'https://x#f', 'http:///x', '']) {
    assert.equal(api.normalizeApiBaseUrl(bad), '')
  }
})

test('查名和图标共用同一地址，失败时不切换线路', async t => {
  const base = 'https://example.org/sky'
  const items = { body: '956064331' }
  assert.equal(api.cosmeticIconUrl('body', items.body, base), base + '/img/cosmetic/body/956064331?size=small')
  const request = t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(url, base + '/api/v1/resolve-outfits')
    assert.deepEqual(JSON.parse(init.body), { items })
    assert.equal(init.credentials, 'omit')
    assert.equal(init.redirect, 'error')
    return new Response('', { status: 503 })
  })
  await assert.rejects(api.resolveOutfitNames(base, items, new AbortController().signal), /503/)
  assert.equal(request.mock.callCount(), 1)
})

test('三个国服样本按部位识别实际穿戴数', () => {
  const urls = [...new Set(source('./国服账号/国服账号.md').match(/https:\/\/sky\.thatg\.co\/o=[A-Za-z0-9_-]+/g))]
  assert.equal(urls.length, 3)
  const results = urls.map(parseSkyOfflineUrl)
  assert.deepEqual(results.map(x => x.wornCount), [7, 8, 8])
  assert.deepEqual(results.map(x => x.outfits.find(i => i.slot === 'body').id), ['3114889986', '3359163064', '1796000040'])
  assert.ok(results.every(p => p.outfits.length === 10))
})

test('ID 范围、符号与空槽按部位区分', () => {
  assert.equal(normalizeOutfitId(-2), '4294967294')
  assert.equal(normalizeOutfitId(-1), '0')
  assert.equal(normalizeOutfitId('4294967296'), '')
  assert.equal(normalizeOutfitId('956064331a'), '')
  assert.ok(isEmptyOutfit('face', '3599986885'))
  assert.ok(!isEmptyOutfit('hair', '3599986885'))
  assert.ok(!isEmptyOutfit('horn', '1139229702'))
})
