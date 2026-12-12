const byId=id=>document.getElementById(id)
const time=n=>!Number.isInteger(n)?'unknown':[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':')
function add(parent,tag,text,style=''){
  const el=document.createElement(tag)
  el.textContent=text
  el.className=style
  parent.append(el)
  return el
}
let done=[]
function render(){
  const data=sample(byId('mode').value)
  const {tasks,timeline,meetings,merged,invalidEvents}=plan({...data,done})
  const warnings=[]
  if(data.missing.length) warnings.push(data.missing.join(', ')+' unavailable.')
  if(invalidEvents) warnings.push('Calendar entries with invalid times were omitted.')
  if(data.missing.length || invalidEvents) warnings.push('Suggested times are paused until coverage returns.')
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
  byId('headline').textContent=tasks[0]?.title || 'All priorities complete'
  byId('lead').textContent=tasks.length?'First deadline at '+time(tasks[0].due)+'. '+tasks[0].note:'Review your remaining appointments below.'
  byId('count').textContent=done.length+' of 3 complete'
  byId('tasks').replaceChildren()
  for(const t of tasks){
    const card=add(byId('tasks'),'article','')
    const label=add(card,'label','')
    const check=add(label,'input','')
    check.type='checkbox'
    check.onchange=()=>{
      done.push(t.thread)
      render()
      ;(document.querySelector('article input')||byId('reset')).focus()
    }
    add(label,'b',t.title)
    add(card,'small','Due '+time(t.due)+' · '+t.minutes+' min · '+(t.slot===null?t.reason:'Suggested '+time(t.slot)))
    const detail=add(card,'details','')
    add(detail,'summary','Why this matters · '+t.source)
    add(detail,'p',t.note)
  }
  if(done.length) add(byId('tasks'),'p','Completed · '+data.mail.filter(m=>done.includes(m.thread)).map(m=>m.title).join(', '))
  byId('timeline').replaceChildren()
  for(const t of timeline){
    const row=add(byId('timeline'),'div','','event '+(t.conflict?'warn':t.suggested?'suggested':''))
    add(row,'time',time(t.start)+'–'+time(t.end))
    const body=add(row,'div',t.title)
    add(body,'small',t.suggested?'Suggested work':(t.conflict?'Conflict':'Scheduled')+' · '+t.sources.join(' + '))
  }
  byId('coverage').textContent='Gmail and Outlook mail · '+(data.missing.length?'Outlook calendar only':'Outlook and Google calendars')+' · '+merged+(merged===1?' duplicate event merged':' duplicate events merged')
}
byId('mode').onchange=()=>{done=[];render()}
byId('reset').onclick=()=>{byId('mode').value='normal'; done=[]; render()}
render()
