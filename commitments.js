// Offline baseline for normalized, same-day English messages with shared thread IDs.
// Supports explicit requests, sent promises and whole-thread closures only.
function extract(messages) {
  const threads = new Map()
  for (const {thread, text, sent} of [...messages].sort((a,b)=>a.at.localeCompare(b.at))) {
    if (/^no action needed[.!]?$/im.test(text) || /[.!] no action needed[.!]?$/i.test(text)) {
      threads.delete(thread)
      continue
    }
    const pattern = sent === true
      ? /\bi will ([^.!?]+?) by ([01]\d:[0-5]\d|2[0-3]:[0-5]\d)\b/gi
      : /\b(?:please|could you) ([^.!?]+?) by ([01]\d:[0-5]\d|2[0-3]:[0-5]\d)\b/gi
    for (const [,phrase,due] of text.matchAll(pattern)) {
      const action = phrase.trim().toLowerCase()
      if (!threads.has(thread)) threads.set(thread,new Map())
      threads.get(thread).set(action,{thread,action,due})
    }
  }
  return [...threads.values()].flatMap(actions=>[...actions.values()])
}

function score(actual,expected) {
  const missed = [...expected], extra = []
  for (const item of actual) {
    const index = missed.findIndex(ref=>ref.thread===item.thread &&
      ref.action===item.action && ref.due===item.due)
    if (index===-1) extra.push(item)
    else missed.splice(index,1)
  }
  const hits = actual.length-extra.length
  return {hits,missed,extra,precision:actual.length ? hits/actual.length : null,
    recall:expected.length ? hits/expected.length : null}
}

module.exports = {extract,score}
