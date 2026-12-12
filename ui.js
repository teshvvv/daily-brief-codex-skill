const byId=id=>document.getElementById(id)
const time=n=>!Number.isInteger(n)?'unknown':[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':')
function add(parent,tag,text,style=''){
  const el=document.createElement(tag)
  el.textContent=text
  el.className=style
  parent.append(el)
  return el
}
const normalRecap=byId('recap').cloneNode(true)
let done=[]
function render(){
  const data=sample(byId('mode').value)
  const {tasks,timeline,meetings,merged,invalidEvents,invalidMail,calendarIncomplete}=plan({...data,done:done.map(item=>item.thread)})
  if(data.recap) byId('recap').textContent=data.recap
  else byId('recap').replaceWith(normalRecap.cloneNode(true))
  byId('recap').hidden=Boolean(invalidMail)
  const warnings=[]
  if(Array.isArray(data.missing) && data.missing.length) warnings.push(data.missing.join(', ')+' unavailable.')
  if(invalidEvents) warnings.push('Calendar entries with invalid times were omitted.')
  if(invalidMail) warnings.push('Mail is incomplete. Some tasks may be missing.')
  if(calendarIncomplete) warnings.push('Suggested times are paused until coverage returns.')
  const i=meetings.findIndex(m=>m.conflict)
  if(i>=0){
    // Meetings are sorted. The first conflicting pair must be adjacent.
    const a=meetings[i], b=meetings[i+1]
    warnings.push(a.title+' and '+b.title+' overlap from '+time(b.start)+' to '+
      time(Math.min(a.end,b.end))+'. Ask to move one meeting.')
  }
  const warning=warnings.join(' ')
  byId('alert').hidden=!warning
  byId('alert').textContent=warning
  byId('headline').textContent=tasks[0]?.title || (invalidMail?'Check mail coverage':'All priorities complete')
  byId('lead').textContent=tasks.length?'Top priority due at '+time(tasks[0].due)+'. '+tasks[0].note:'Review your remaining appointments below.'
  byId('count').textContent=done.length+' of '+(done.length+tasks.length)+' complete'
  byId('tasks').replaceChildren()
  for(const [index,t] of tasks.entries()){
    const card=add(byId('tasks'),'article','')
    const label=add(card,'label','')
    const check=add(label,'input','')
    check.type='checkbox'
    check.onchange=()=>{
      done.push({thread:t.thread,title:t.title})
      render()
      const remaining=byId('tasks').querySelectorAll('input')
      const next=remaining[index] || remaining[remaining.length-1] || byId('reset')
      next.focus()
    }
    add(label,'b',t.title)
    const timing=add(card,'small','Due '+time(t.due)+' · '+t.minutes+' min · '+(t.slot===null?t.reason:'Suggested '+time(t.slot)))
    timing.id='timing-'+index
    check.setAttribute('aria-describedby',timing.id)
    const detail=add(card,'details','')
    const summary=add(detail,'summary','Why this matters · '+t.source)
    summary.setAttribute('aria-label',summary.textContent+' · '+t.title)
    add(detail,'p',t.note)
    add(detail,'small',t.rationale)
  }
  if(done.length) add(byId('tasks'),'p','Completed · '+done.map(item=>item.title).join(', '))
  byId('timeline').replaceChildren()
  for(const t of timeline){
    const row=add(byId('timeline'),'div','','event '+(t.conflict?'warn':t.suggested?'suggested':''))
    add(row,'time',time(t.start)+'–'+time(t.end))
    const body=add(row,'div',t.title)
    add(body,'small',t.suggested?'Suggested work':(t.conflict?'Conflict':'Scheduled')+' · '+t.sources.join(' + '))
  }
  byId('coverage').textContent=(invalidMail?'Partial mail':'Gmail and Outlook mail')+' · '+(calendarIncomplete?'Partial calendar coverage':'Outlook and Google calendars')+' · '+merged+(merged===1?' duplicate event merged':' duplicate events merged')
}
byId('mode').onchange=()=>{done=[];render()}
byId('reset').onclick=()=>{byId('mode').value='normal'; done=[]; render()}
render()
