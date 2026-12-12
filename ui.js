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
const questions=document.querySelectorAll('#ask button')
let question='first', currentPlan
function showAnswer({tasks,meetings,invalidMail,calendarIncomplete}){
  for(const button of questions) button.setAttribute('aria-pressed',String(button.dataset.question===question))
  const task=tasks[0]
  const meeting=meetings.find(m=>m.end>540)
  let answer
  if(question==='meeting'){
    answer=meeting ? meeting.title+' · '+time(meeting.start)+'–'+time(meeting.end)+' · '+meeting.sources.join(' + ')+
      (meeting.conflict ? '. Overlaps another meeting.' : '') : 'No remaining meetings in the available records.'
  } else if(!task){
    answer=invalidMail ? 'Check mail coverage before choosing a task.' : 'All listed tasks are complete.'
  } else if(question==='first'){
    answer=task.title+' · Due '+time(task.due)+' · '+task.source+'. '+task.note
  } else {
    const slot=task.slot===null ? task.reason : 'Suggested '+time(task.slot)+'–'+time(task.slot+task.minutes)
    answer=slot+'. '+task.title+' needs '+task.minutes+' minutes by '+time(task.due)+' ('+task.source+').'
    if(!calendarIncomplete) answer+=' Checked Outlook and Google calendars.'
  }
  if(calendarIncomplete) answer+=' Calendar coverage is partial. Suggested times are paused.'
  if(invalidMail && task) answer+=' Mail coverage is partial.'
  byId('answer').textContent=answer
}
for(const button of questions) button.onclick=()=>{question=button.dataset.question;showAnswer(currentPlan)}
function render(){
  const data=sample(byId('mode').value)
  const {tasks,timeline,meetings,merged,invalidEvents,invalidMail,calendarIncomplete}=plan({...data,done:done.map(item=>item.thread)})
  currentPlan={tasks,meetings,invalidMail,calendarIncomplete}
  showAnswer(currentPlan)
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
byId('reset').onclick=()=>{byId('mode').value='normal'; question='first'; done=[]; render()}
render()
