const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const read = name => fs.readFileSync(path.join(__dirname,'../evidence',name),'utf8')

test('every work ID appears exactly once in the issue map', () => {
  const expected = Object.entries({C:10,E:10,A:10,Y:7})
    .flatMap(([prefix,n])=>Array.from({length:n},(_,i)=>prefix+(i+1)))
  const rows = read('backlog.md').split('\n').filter(row=>row.includes('/issues/'))
  const ids = rows.flatMap(row=>row.split('|')[1].trim().split(/\s+/))
  assert.deepEqual(ids.sort(),expected.sort())
  for (const row of rows) assert.match(row,/teshvvv\/daily-brief-codex-skill\/issues\/\d+\)/)
})
test('eight lifecycle records and linked local evidence files exist', () => {
  const pack = read('CODEX-EVIDENCE-PACK.md')
  for (const stage of 'Understand Plan Build Test Review Document Ship Automate'.split(' '))
    assert.ok(pack.includes('| '+stage+' |'),stage)
  for (const name of fs.readdirSync(path.join(__dirname,'../evidence')).filter(f=>f.endsWith('.md')))
    for (const [,file] of read(name).matchAll(/\]\((?!https?:)([^)#]+)/g)) read(file)
})

test('migration crosswalk matches each active issue and all converted commit IDs',()=>{
  const links = text => [...text.matchAll(/daily-brief-codex-skill\/issues\/(\d+)\)/g)].map(m=>m[1])
  const ids=links(read('backlog.md'))
  assert.equal(new Set(ids).size,13)
  assert.deepEqual(links(read('migration.md').split('## Issue crosswalk').at(-1)),ids)
  const pairs=read('commit-map.csv').trim().split('\n').slice(1)
  assert.equal(pairs.length,16)
  for(const pair of pairs) assert.match(pair,/^[a-f0-9]{64},[a-f0-9]{40}$/)
  for(const col of [0,1]) assert.equal(new Set(pairs.map(p=>p.split(',')[col])).size,16)
})

test('each prompt log run has a unique link target',()=>{
  const ids = [...read('prompt-log.md').matchAll(/^## (DP-\d+)\b/gm)].map(match=>match[1])
  assert.ok(ids.length)
  assert.equal(new Set(ids).size,ids.length)
})

test('saved fictional skill example retains the conflict and withholds work slots',()=>{
  const brief=read('skill-run.md').split('### Monday 14 December 2026')[1].split('### How to assess')[0]
  assert.match(brief,/10:15–10:30/)
  assert.match(brief,/10:00–10:30/)
  assert.match(brief,/Google Calendar is unavailable. Suggested work times are paused/)
  const actions=brief.split('\n').filter(line=>line.startsWith('- [ ]'))
  assert.equal(actions.length,2)
  assert.match(actions.join(' '),/print proof by 11:00/)
  assert.doesNotMatch(actions.join(' '),/venue|forward|sale/i)
})
