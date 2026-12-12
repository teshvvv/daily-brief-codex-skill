const test=require('node:test')
const assert=require('node:assert/strict')
const plan=require('../planner')
const sample=require('../sample')
test('duplicate meeting retains provenance',()=>{
  const p=plan(sample())
  assert.equal(p.merged,1)
  assert.deepEqual(p.meetings[0].sources,['Outlook','Google Calendar'])
})
test('overlap differs from duplicate',()=>{
  assert.equal(plan(sample('collision')).meetings.filter(m=>m.conflict).length,2)
})
test('missing calendar suppresses all proposals',()=>{
  const p=plan(sample('offline'))
  assert.equal(p.timeline.length,2)
  assert.ok(p.tasks.every(t=>t.slot===null))
})
test('closed threads and promotions stay out even in reverse order',()=>{
  const d=sample()
  d.mail.reverse()
  assert.deepEqual(plan(d).tasks.map(t=>t.thread),['proof','venue','invoice'])
})
test('boundary, future, draft and stale mail',()=>{
  const mail=[{at:-1440},{at:-1441},{at:541},{at:300,draft:true}].map((m,thread)=>({...sample().mail[0],...m,thread}))
  assert.deepEqual(plan({mail,events:[]}).tasks.map(t=>t.thread),[0])
})
test('late start flags unachievable deadline',()=>{
  const p=plan({...sample(),now:590})
  assert.equal(p.tasks[0].slot,null)
  assert.equal(p.tasks[1].slot,660)
})
test('intervals may touch and work must finish by deadline',()=>{
  const d=sample()
  d.mail[0].minutes=60
  assert.equal(plan(d).tasks[0].slot,540)
  d.mail[0].minutes++
  assert.equal(plan(d).tasks[0].slot,null)
})
test('empty inputs',()=>assert.equal(plan({events:[],mail:[]}).timeline.length,0))
test('cancellations and declines',()=>{
  const d=sample()
  d.events[0].cancelled=true
  d.events[1].declined=true
  assert.equal(plan(d).meetings.length,2)
})
test('replan without mutating inputs',()=>{
  const d=sample()
  const original=structuredClone(d)
  assert.equal(plan({...d,done:['proof']}).tasks[0].slot,540)
  assert.deepEqual(d,original)
})
test('every suggestion respects commitments and other proposals',()=>{
  for(const mode of ['normal','collision','offline']) for(let now=540;now<=1020;now+=5){
    const {timeline}=plan({...sample(mode),now})
    for(const t of timeline.filter(m=>m.suggested)){
      assert.ok(t.start>=now && t.end<=1020)
      assert.ok(timeline.every(m=>m===t || m.start>=t.end || m.end<=t.start))
    }
  }
})

test('unidentified meetings at the same time remain distinct',()=>{
  const d=sample()
  delete d.events[0].uid
  delete d.events[1].uid
  assert.equal(plan(d).meetings.filter(m=>m.conflict).length,2)
})
test('malformed calendar interval blocks proposals but retains known meetings',()=>{
  for (const end of [null,500,600,NaN,1500,'660']) {
    const d=sample()
    d.events[0].end=end
    const p=plan(d)
    assert.equal(p.meetings.length,3)
    assert.ok(p.tasks.every(t=>t.slot===null))
    assert.equal(p.invalidEvents,1)
  }
})
test('source metadata cannot mark a meeting as suggested work',()=>{
  const d=sample()
  d.events[0].suggested=true
  assert.ok(!plan(d).meetings[0].suggested)
})
test('invalid work intervals never consume time or corrupt later suggestions',()=>{
  for (const minutes of [0,-10,NaN,undefined,'30',2.5]) {
    const d=sample()
    d.mail[0].minutes=minutes
    const p=plan(d)
    assert.equal(p.tasks[0].slot,null)
    assert.equal(p.tasks[1].slot,540)
  }
})
test('unknown deadline cannot authorize a time slot',()=>{
  const d=sample()
  delete d.mail[0].due
  assert.equal(plan(d).tasks[0].slot,null)
})
test('missing message timestamp cannot supersede a real request',()=>{
  const d=sample()
  d.mail.unshift({thread:'proof', closed:true})
  assert.equal(plan(d).tasks[0].thread,'proof')
})
test('unknown local time cannot produce a plan',()=>{
  for (const now of [-1,1440,NaN,null]) assert.throws(()=>plan({...sample(),now}),RangeError)
})
