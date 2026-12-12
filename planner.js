// Calendar timestamps must identify an instant. Never fall back to the device zone.
function instant(value) {
  if (typeof value !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?(?:Z|[+-](?:(?:0\d|1[0-3]):[0-5]\d|14:00))$/.test(value)) return NaN
  const date=value.slice(0,10)
  const midnight=Date.parse(date+'T00:00Z')
  if (!Number.isFinite(midnight) || new Date(midnight).toISOString().slice(0,10)!==date) return NaN
  return Date.parse(value)
}

function interval(event, midnight) {
  let {start,end}=event
  let occurrenceMs
  if (typeof start==='string' || typeof end==='string') {
    const from=instant(start), to=instant(end)
    if (!Number.isFinite(midnight) || !(from<to)) return null
    // Preserve occurrence identity before clipping to visible planning minutes.
    occurrenceMs=from-midnight
    start=Math.floor(occurrenceMs/60000)
    end=Math.ceil((to-midnight)/60000)
    if (end<=0 || start>=1440) return {outside:true}
    start=Math.max(0,start)
    end=Math.min(1440,end)
  }
  if (!Number.isInteger(start) || !Number.isInteger(end) ||
      start<0 || end>1440 || start>=end) return null
  return {start,end,occurrenceMs:occurrenceMs ?? start*60000}
}

function plan({events, mail, day, calendarComplete=false, missing=[], now=540, done=[]}) {
  if (!Number.isInteger(now) || now < 0 || now >= 1440) throw new RangeError('Invalid local minute')
  const midnight=instant(day+'T00:00+05:30')
  let invalidEvents=Array.isArray(events)?0:1
  const incomplete=calendarComplete!==true || !Array.isArray(missing) || missing.length>0
  const copies=new Map()
  for (const e of Array.isArray(events)?events:[]) {
    if (e?.cancelled===true || e?.declined===true ||
        (Array.isArray(missing) && missing.includes(e?.source))) continue
    const span=e && interval(e,midnight)
    if (!span) { invalidEvents++; continue }
    if (span.outside) continue
    const {start,end}=span
    const key=typeof e.uid==='string' && e.uid.trim()
      ? JSON.stringify([e.uid,span.occurrenceMs]) : Symbol()
    const old=copies.get(key)
    if (old) {
      old.end=Math.max(old.end,end)
      old.sources.push(e.source)
    } else copies.set(key,{start,end,title:e.title,suggested:false,sources:[e.source]})
  }
  const calendarIncomplete=incomplete || invalidEvents>0
  const meetings = [...copies.values()].sort((a,b)=>a.start-b.start)
  const overlaps = (a,b)=>a.start<b.end && b.start<a.end
  for (const m of meetings) m.conflict = meetings.some(n=>m!==n && overlaps(m,n))
  const latest=new Map()
  let invalidMail=Array.isArray(mail)?0:1
  for (const m of Array.isArray(mail)?mail:[]) {
    if (m?.draft || m?.promo) continue
    if (!Number.isInteger(m?.at) ||
        !(Number.isSafeInteger(m.thread) || (typeof m.thread==='string' && m.thread.trim()))) {
      invalidMail++
      continue
    }
    if (m.at>now || m.at< -1440) continue
    const previous=latest.get(m.thread)
    if (!previous || m.at>previous.at || (m.at===previous.at && m.closed===true))
      latest.set(m.thread,m)
  }
  // Copy only display fields. Never pass raw messages or calendar metadata to the UI.
  const tasks=[...latest.values()].filter(m=>!m.closed && !done.includes(m.thread))
    .sort((a,b)=>a.priority-b.priority || a.due-b.due).slice(0,3)
    .map(({thread,title,source,note,minutes,due,priority})=>({
      thread,title,source,note,minutes,due,
      rationale:priority===1 ? 'Urgent work comes first. Earlier deadlines break ties.'
        : 'Standard priority. Earlier deadlines come first within this group.'
    }))
  const timeline = [...meetings]
  for (const t of tasks) {
    if (calendarIncomplete) { tSlot(null,'Calendar incomplete'); continue }
    if (!Number.isInteger(t.minutes) || t.minutes <= 0 || !Number.isInteger(t.due)) {
      tSlot(null,'Check duration or deadline')
      continue
    }
    let start = Math.max(540,now)
    for (const item of timeline) {
      if (start+t.minutes <= item.start) break
      start = Math.max(start,item.end)
    }
    if (start+t.minutes > Math.min(1020,t.due)) tSlot(null,'No gap before deadline')
    else {
      tSlot(start,'Suggested')
      timeline.push({start,end:start+t.minutes,title:t.title,suggested:true})
      timeline.sort((a,b)=>a.start-b.start)
    }
    function tSlot(slot,reason) {
      Object.assign(t,{slot,reason})
    }
  }
  return {tasks,timeline,meetings,invalidEvents,invalidMail,calendarIncomplete,merged:meetings.reduce((n,m)=>n+m.sources.length-1,0)}
}
if (typeof module !== 'undefined') module.exports = plan
