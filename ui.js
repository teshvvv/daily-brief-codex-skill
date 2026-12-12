const byId=id=>document.getElementById(id)
const time=n=>[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':')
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
  const {tasks,timeline,meetings,merged}=plan({...data,done})
  const conflict=meetings.some(m=>m.conflict)
  const warning=data.missing.length?'Google Calendar is unavailable. Suggested times are paused until coverage returns.':conflict?'Design review and Client check-in overlap from 10:30 to 11:00. Ask to move one meeting.':''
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
