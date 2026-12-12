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

test('effort scorer preserves failures, checks settings and reports only measured medians',()=>{
  const compare=require('./compare-effort')
  const trials=['low','high','high','low','low','high'].map((effort,i)=>({
    effort,model:'mock',response:JSON.stringify(labels),ms:10+i,tokens:null}))
  trials[1].response='MALFORMED_EXAMPLE'
  trials[2].response=JSON.stringify([...labels,labels[0]])
  const result=compare(trials)
  assert.equal(result.groups[0].medianMs,13)
  assert.equal(result.groups[0].medianTokens,null)
  assert.equal(result.groups[1].failed,1)
  assert.equal(result.rows[1].missed,5)
  assert.equal(result.rows[2].extra,1)
  assert.ok(!JSON.stringify(result).includes('MALFORMED_EXAMPLE'))
  assert.throws(()=>compare(trials.slice(1)))
  assert.throws(()=>compare([...trials].reverse()))
  trials[1].model='changed'
  assert.throws(()=>compare(trials))
})

test('frozen effort inputs match the original fixture bytes',()=>{
  const hashes={
    'expected.json':'252a7e42eb0603391adcb76f6df72a247bd1909fe62f45cd59a155baab8356eb',
    'inbox.json':'8b2e8dfd9d5f319070e2efeba54dd9f4d7b2744edb936cf9dbbc08cdba4f7f1a',
    'prompt.txt':'bab8806ac82b88cd852de14f3b615d5cddaf1787081303919b4f3ab5ef06077f'}
  for(const [name,expected] of Object.entries(hashes)){
    const bytes=require('node:fs').readFileSync(require.resolve('./fixtures/'+name))
    assert.equal(require('node:crypto').createHash('sha256').update(bytes).digest('hex'),expected)
  }
})

test('Astra protocol uses the frozen input and three balanced rounds',()=>{
  const read=name=>require('node:fs').readFileSync(require.resolve('./fixtures/'+name),'utf8')
  assert.equal(read('ask.txt'),read('prompt.txt')+read('inbox.json'))
  const compare=require('./compare-effort')
  const runs='Light High Ultra High Ultra Light Ultra Light High'.split(' ').map((effort,i)=>({
    effort,model:'GPT-6.3 Astra',ms:i+1,response:JSON.stringify(labels)}))
  runs[0].response='invalid'
  runs[1].response=JSON.stringify([...labels,labels[0]])
  const {groups}=compare(runs)
  assert.deepEqual(groups.map(g=>g.medianMs),[6,4,5])
  assert.deepEqual(groups.map(g=>g.hits),[10,15,15])
  assert.equal(groups[0].recall,10/15)
  assert.equal(groups[1].precision,15/16)
  assert.equal(groups[2].medianTokens,null)
  assert.throws(()=>compare(runs.slice(0,6)))
  assert.throws(()=>compare(runs.map(r=>({...r,model:'different'}))))
  runs[0].effort='Medium'
  assert.throws(()=>compare(runs))
})

test('December replay keeps trial numbers and flags deviations from the frozen order',()=>{
  const compare=require('./compare-effort')
  const rows=require('../evidence/astra-results.json')
  // Synthetic replies exercise the scorer. Actual response text stays private.
  const runs=rows.map(({effort,ms})=>({model:'GPT-6.3 Astra',effort,ms,response:'[]'}))
  assert.throws(()=>compare(runs))
  const replay=compare(runs,true)
  assert.deepEqual(replay.deviations,[4,5,6,8,9])
  assert.deepEqual(replay.groups.map(g=>g.medianMs),[12840,9130,8070])
  assert.ok(replay.groups.every(g=>g.medianTokens===null))
  assert.throws(()=>compare(runs.slice(0,6),true))
  assert.throws(()=>compare(runs.reverse(),true))
})
