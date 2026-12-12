function plan({events, mail, missing = [], now = 540, done = []}) {
  if (!Number.isInteger(now) || now < 0 || now >= 1440) throw new RangeError('Invalid local minute')
  let invalidEvents = 0
  const copies = new Map()
  for (const e of events) {
    if (e.cancelled || e.declined || missing.includes(e.source)) continue
    if (!Number.isInteger(e.start) || !Number.isInteger(e.end) ||
        e.start < 0 || e.end > 1440 || e.start >= e.end) {
      invalidEvents++
      continue
    }
    // Only a shared, nonempty event identifier can establish a duplicate.
    const key = typeof e.uid === 'string' && e.uid.trim()
      ? JSON.stringify([e.uid, e.start]) : Symbol()
    const old = copies.get(key)
    if (old) {
      old.end = Math.max(old.end, e.end)
      old.sources.push(e.source)
    } else copies.set(key, {...e, suggested:false, sources:[e.source]})
  }
  const meetings = [...copies.values()].sort((a,b)=>a.start-b.start)
  const overlaps = (a,b)=>a.start<b.end && b.start<a.end
  for (const m of meetings) m.conflict = meetings.some(n=>m!==n && overlaps(m,n))
  const latest = new Map()
  for (const m of mail) {
    if (!Number.isInteger(m.at) || m.at > now || m.at < -1440 || m.draft || m.promo) continue
    if (!latest.has(m.thread) || m.at >= latest.get(m.thread).at) latest.set(m.thread,m)
  }
  const tasks = [...latest.values()].filter(m=>!m.closed && !done.includes(m.thread))
    .sort((a,b)=>a.priority-b.priority || a.due-b.due).slice(0,3).map(t=>({...t}))
  const timeline = [...meetings]
  for (const t of tasks) {
    if (missing.length || invalidEvents) { tSlot(null,'Calendar incomplete'); continue }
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
  return {tasks,timeline,meetings,invalidEvents,merged:meetings.reduce((n,m)=>n+m.sources.length-1,0)}
}
if (typeof module !== 'undefined') module.exports = plan
