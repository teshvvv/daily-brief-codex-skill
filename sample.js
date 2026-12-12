function sample(mode) {
  const outlook='Outlook', google='Google Calendar'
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
    {thread:'invoice',source:'Gmail',at:-510,title:'Check the printer invoice',priority:2,due:1020,minutes:20,note:'The invoice arrived yesterday. Compare the print quantity with the approved quote before close of business.'},
    {thread:'travel',source:'Outlook',at:-540,title:'Book train tickets',priority:1,due:570,minutes:20},
    {thread:'travel',source:'Outlook',at:500,closed:true},
    {thread:'sale',promo:true,at:510,title:'Sale ends soon'}
  ]}
}
if (typeof module !== 'undefined') module.exports = sample
