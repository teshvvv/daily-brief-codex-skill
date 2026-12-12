function sample(mode) {
  const outlook='Outlook', google='Google Calendar'
  if(mode==='updates'){
    // Both providers have refreshed the same occurrence in this snapshot.
    const data=sample('normal')
    for(const event of data.events){
      if(event.uid==='review') Object.assign(event,{start:555,end:615})
    }
    data.mail.push(
      {thread:'invoice',source:'Gmail',at:515,closed:true,status:'settled'},
      {thread:'venue',source:'Outlook',at:520,closed:true,status:'replied'},
      {...data.mail.find(m=>m.thread==='proof'),at:525,due:555,
        note:'The review moved from 10:00 to 09:15. Only 15 minutes remain for 30 minutes of work. Ask Mira to agree on a later delivery.'}
    )
    data.recap='Printer payment confirmed at 08:35. Venue reply sent at 08:40. Design review moved to 09:15.'
    return data
  }
  const review={uid:'review',title:'Design review',start:600,end:660}
  const events=[
    {...review,source:outlook},{...review,start:'2026-12-14T04:30Z',end:'2026-12-14T05:30Z',source:google},
    {uid:'lunch',title:'Lunch with Jo',start:780,end:840,source:google},
    {uid:'retro',title:'Team retrospective',start:930,end:975,source:outlook}
  ]
  if(mode==='collision') events.push({uid:'client',title:'Client check-in',start:630,end:690,source:google})
  return {calendarComplete:mode!=='offline',day:'2026-12-14',events,missing:mode==='offline'?[google]:[],mail:[
    {thread:'proof',source:'Gmail',at:-420,title:'Send the revised proofs',priority:1,due:600,minutes:30,note:'Mira requested the final proofs yesterday at 17:00. The team needs them for the design review.'},
    {thread:'venue',source:'Outlook',at:490,title:'Confirm the workshop venue',priority:2,due:750,minutes:45,note:'The venue is holding the room until 12:30. Confirm capacity and reply to the coordinator.'},
    {thread:'invoice',source:'Gmail',at:-510,title:'Check the printer invoice',priority:2,due:1020,minutes:20,note:'The invoice is unpaid. Compare the print quantity with the approved quote before close of business.'},
    {thread:'travel',source:'Outlook',at:-540,title:'Book train tickets',priority:1,due:570,minutes:20},
    {thread:'travel',source:'Outlook',at:500,closed:true},
    {thread:'sale',promo:true,at:510,title:'Sale ends soon'}
  ]}
}
if (typeof module !== 'undefined') module.exports = sample
