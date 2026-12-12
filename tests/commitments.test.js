const test = require('node:test')
const assert = require('node:assert/strict')
const {extract,score} = require('../commitments')
const messages = require('./fixtures/inbox.json')
const labels = require('./fixtures/expected.json')

test('duplicate copies, revisions, separate promises, closures and noise',()=>{
  for (const order of [messages,[...messages].reverse()]) {
    const result = score(extract(order),labels)
    assert.deepEqual(result,{hits:5,missed:[],extra:[],precision:1,recall:1})
  }
})

test('a duplicate cannot hide a missed same-thread promise',()=>{
  const [a,b] = labels.filter(x=>x.thread==='expo')
  assert.deepEqual(score([a,a],[a,b]),{hits:1,missed:[b],extra:[a],precision:0.5,recall:0.5})
  assert.equal(score([],labels).precision,null)
  assert.equal(score([],[]).recall,null)
})

test('a changed deadline counts as both an extra prediction and a miss',()=>{
  const wrong = {...labels[0],due:'20:00'}
  assert.equal(score([wrong],[labels[0]]).hits,0)
})
