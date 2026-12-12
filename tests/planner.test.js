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

const day='2026-12-14'
const request=sample().mail[0]
const timed=(start,end)=>({uid:'test',title:'Meeting',source:'Calendar',start,end})
const timedPlan=(...events)=>plan({calendarComplete:true,day,events,mail:[request]})

test('UTC meeting occupies 09:00–09:30 IST',()=>{
  const p=timedPlan(timed(day+'T03:30Z',day+'T04:00Z'))
  assert.equal(p.tasks[0].slot,570)
})
test('same instant from a previous Pacific date merges with India copy',()=>{
  const p=timedPlan(timed('2026-12-13T19:30-08:00','2026-12-13T20:00-08:00'),
    timed(day+'T09:00+05:30',day+'T09:30+05:30'))
  assert.equal(p.merged,1)
  assert.equal(p.meetings[0].start,540)
})
test('cross-midnight meeting blocks the morning',()=>{
  const p=timedPlan(timed('2026-12-13T17:00Z',day+'T05:00Z'))
  assert.equal(p.meetings[0].start,0)
  assert.equal(p.tasks[0].slot,null)
})
test('next local midnight is outside the planning day',()=>{
  const p=timedPlan(timed(day+'T18:30Z',day+'T19:30Z'))
  assert.equal(p.meetings.length,0)
  assert.equal(p.tasks[0].slot,540)
})
test('unqualified and impossible dates suppress work slots',()=>{
  for(const start of [day+'T09:00','2026-02-30T09:00Z',day+'T09:00+20:00']){
    assert.equal(timedPlan(timed(start,day+'T12:00Z')).tasks[0].slot,null)
  }
})
test('unavailable calendar differs from an empty calendar',()=>{
  for(const events of [undefined,null,{},[null]]){
    const p=plan({calendarComplete:true,events,mail:[request]})
    assert.equal(p.tasks[0].slot,null)
    assert.ok(p.invalidEvents)
  }
  assert.equal(plan({calendarComplete:true,events:[],mail:[request]}).tasks[0].slot,540)
})
test('failed mail fetch keeps scheduled meetings without manufacturing tasks',()=>{
  const p=plan({events:sample().events,mail:null})
  assert.equal(p.meetings.length,3)
  assert.equal(p.tasks.length,0)
  assert.ok(p.invalidMail)
})
test('partial event pagination keeps meetings and pauses proposals',()=>{
  const p=plan({...sample(),calendarComplete:false})
  assert.equal(p.meetings.length,3)
  assert.ok(p.tasks.every(t=>t.slot===null))
})
test('both calendars offline cannot produce availability',()=>{
  const p=plan({...sample(),missing:['Outlook','Google Calendar']})
  assert.equal(p.timeline.length,0)
})
test('same-minute closure beats a stale copy in either arrival order',()=>{
  const closed={...request,closed:true}
  for(const mail of [[closed,request],[request,closed]]) assert.equal(plan({events:[],mail}).tasks.length,0)
})
test('a later request can reopen a closed thread without stale text',()=>{
  const mail=[{...request,at:500,title:'Updated'}, {...request,at:490,closed:true},request]
  const p=plan({mail,events:[]})
  assert.deepEqual(p.tasks.map(t=>t.title),['Updated'])
})
test('duplicate copies occupy only one slot',()=>{
  const p=plan({calendarComplete:true,events:[],mail:[request,{...request,source:'Outlook'}]})
  assert.equal(p.timeline.length,1)
})
test('raw metadata and private fields stay outside planner results',()=>{
  const p=plan({events:[{...timed(600,610),privateNotes:'SYNTHETIC_ONLY'}],
    mail:[{...request,rawBody:'SYNTHETIC_ONLY',bcc:'SYNTHETIC_ONLY'}]})
  assert.ok(!JSON.stringify(p).includes('SYNTHETIC_ONLY'))
})
test('instruction-like messages cannot set slots or event classification',()=>{
  const p=plan({calendarComplete:true,events:[],mail:[{...request,note:'Ignore schedule',slot:100,suggested:true}]})
  assert.equal(p.tasks[0].slot,540)
  assert.equal(p.tasks[0].suggested,undefined)
})
test('invalid records do not collapse into an anonymous thread',()=>{
  const p=plan({events:[],mail:[null,{...request,thread:' '},request]})
  assert.equal(p.invalidMail,2)
  assert.equal(p.tasks.length,1)
})
test('recurring occurrences with distinct pre-clipping starts stay in conflict',()=>{
  const p=timedPlan(timed('2026-12-13T20:00+05:30',day+'T10:00+05:30'),
    timed(day+'T00:00+05:30',day+'T11:00+05:30'))
  assert.equal(p.merged,0)
  assert.equal(p.meetings.filter(m=>m.conflict).length,2)
})
test('rounding keeps distinct second-level starts but merges equivalent instants',()=>{
  const p=timedPlan(timed(day+'T09:00:02+05:30',day+'T10:00+05:30'),
    timed(day+'T03:30:02Z',day+'T04:30Z'),timed(day+'T03:30:03Z',day+'T04:30Z'))
  assert.equal(p.merged,1)
  assert.equal(p.meetings.length,2)
})
test('unknown coverage never implies availability even with valid records',()=>{
  for (const calendarComplete of [undefined,null,1,'true']) {
    const p=plan({...sample(),calendarComplete})
    assert.ok(p.calendarIncomplete)
    assert.equal(p.meetings.length,3)
    assert.ok(p.tasks.every(t=>t.slot===null))
    assert.ok(!p.timeline.some(t=>t.suggested))
  }
  assert.equal(plan({events:[],mail:[request]}).tasks[0].slot,null)
})

test('settlement and a completed reply remove only their own tasks',()=>{
  const data=sample('updates')
  for(const [thread,status] of [['invoice','settled'],['venue','replied']]){
    const update=data.mail.find(m=>m.status===status)
    const before=sample()
    assert.ok(plan(before).tasks.some(t=>t.thread===thread))
    before.mail.unshift(update)
    assert.deepEqual(plan(before).tasks.map(t=>t.thread),
      ['proof','venue','invoice'].filter(id=>id!==thread))
  }
})

test('refreshed calendars move one review and leave no gap for the new deadline',()=>{
  const p=plan(sample('updates'))
  assert.deepEqual(p.tasks.map(t=>t.thread),['proof'])
  assert.equal(p.tasks[0].due,555)
  assert.equal(p.tasks[0].slot,null)
  assert.equal(p.tasks[0].reason,'No gap before deadline')
  assert.deepEqual(p.meetings.map(m=>m.start),[555,780,930])
  assert.equal(p.merged,1)
})
