const {score}=require('../commitments')
const labels=require('./fixtures/expected.json')
const astra=['Light','High','Ultra','High','Ultra','Light','Ultra','Light','High']
const legacy=['low','high','high','low','low','high']
const median=xs=>xs.every(Number.isFinite) ? [...xs].sort((a,b)=>a-b)[1] : null

function compare(runs){
  if(!Array.isArray(runs)||![6,9].includes(runs.length)) throw Error('Expected six legacy or nine Astra trials')
  const order=runs.length===9 ? astra : legacy
  if(order===astra && runs[0]?.model!=='GPT-6.3 Astra') throw Error('Verify the Astra model label')
  const rows=runs.map((r,i)=>{
    if(!r || typeof r.model!=='string'||!r.model.trim()||r.model!==runs[0].model||r.effort!==order[i])
      throw Error('Use one model and the frozen effort order')
    for(const k of ['ms','tokens','corrections']){
      if(r[k]!=null&&(!Number.isSafeInteger(r[k])||r[k]<0)) throw Error('Invalid measurement')
    }
    let predictions
    try { predictions=JSON.parse(r.response) } catch {}
    const valid=typeof r.response==='string' && Array.isArray(predictions)&&predictions.every(x=>
      x&&Object.keys(x).length===3&&['thread','action','due'].every(k=>typeof x[k]==='string'&&x[k].trim())
      && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(x.due))
    const {hits,extra,missed,precision,recall}=score(valid?predictions:[],labels)
    return {trial:i+1,effort:r.effort,valid,hits,extra:extra.length,missed:missed.length,precision,recall}
  })
  const groups=[...new Set(order)].map(effort=>{
    const batch=runs.filter(r=>r.effort===effort)
    const measurements=rows.filter(row=>row.effort===effort)
    const total=key=>measurements.reduce((sum,row)=>sum+row[key],0)
    const hits=total('hits'),extra=total('extra'),missed=total('missed')
    return {effort,hits,extra,missed,precision:hits+extra ? hits/(hits+extra) : null,
      recall:hits/(hits+missed),failed:measurements.filter(row=>!row.valid).length,
      medianMs:median(batch.map(r=>r.ms)),medianTokens:median(batch.map(r=>r.tokens)),
      medianCorrections:median(batch.map(r=>r.corrections))}
  })
  return {rows,groups}
}
if(require.main===module){
  const input=require('node:fs').readFileSync(0,'utf8')
  console.log(JSON.stringify(compare(JSON.parse(input)),null,2))
}
module.exports=compare
