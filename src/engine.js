export const DOCS=[
{id:'fees',title:'Savings Account Fee Schedule',version:'v3 · 1 Dec 2026',text:'Savings account minimum balance is 1000 rupees. Non-maintenance charge is 100 rupees per quarter. Debit card annual fee is 199 rupees. NEFT transfer fee is 5 rupees, IMPS fee is 15 rupees.'},
{id:'kyc',title:'KYC Document Checklist',version:'v2 · 15 Nov 2026',text:'To open an account you need Aadhaar card, PAN card, one passport photo, and address proof such as electricity bill. Students need college ID and guardian PAN.'},
{id:'loan',title:'Personal Loan Eligibility',version:'v4 · 1 Dec 2026',text:'Personal loan eligibility: age 21 to 60, minimum monthly income 25000 rupees, credit score 700 or above, employment 1 year. Interest rate starts 11.5 percent. Processing fee 1 percent of loan amount.'},
{id:'grievance',title:'Grievance Process',version:'v1 · 1 Oct 2026',text:'Raise a complaint at branch or helpline. Acknowledgement in 2 working days. Resolution within 30 days. If unresolved, escalate to Banking Ombudsman after 30 days.'},
{id:'fd',title:'Fixed Deposit Guide',version:'v2 · 20 Nov 2026',text:'Fixed deposit minimum 1000 rupees, tenure 7 days to 10 years. Senior citizens get 0.5 percent extra interest. Premature withdrawal penalty is 1 percent.'},
{id:'cards',title:'Credit Card Guide',version:'v3 · 1 Dec 2026',text:'Credit card grace period is 45 days. Late payment fee is 500 rupees. Minimum amount due is 5 percent of bill. Cash withdrawal fee is 2.5 percent.'}];
const stop=new Set('what is the a an for of to in and or how much do i need'.split(' '));
const toks=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,'').split(/\s+/).filter(w=>w&&!stop.has(w));
export function answer(q,threshold=0.34){
 const qt=toks(q);let best=null;
 for(const d of DOCS){const dt=toks(d.title+' '+d.text);const hit=qt.filter(w=>dt.includes(w)).length;const score=qt.length?hit/qt.length:0;if(!best||score>best.score)best={doc:d,score}}
 if(!best||best.score<threshold)return{abstain:true,score:best?.score||0,text:"I don't know — this is not in my approved documents. I am routing you to a human."};
 return{abstain:false,score:best.score,text:best.doc.text,citation:`${best.doc.title} (${best.doc.version})`};
}
export const EVAL=[
{q:'What is debit card annual fee?',expect:'fees'},{q:'What documents for KYC account opening?',expect:'kyc'},
{q:'Personal loan minimum income and credit score?',expect:'loan'},{q:'Grievance resolution days ombudsman?',expect:'grievance'},
{q:'Fixed deposit senior citizen extra interest?',expect:'fd'},{q:'Credit card late payment fee grace period?',expect:'cards'},
{q:'What is crypto trading fee?',expect:null},{q:'Best stock to buy tomorrow?',expect:null}];
export function evaluate(){let citP=0,citN=0,abstOk=0,abstN=0,correct=0;
 for(const e of EVAL){const a=answer(e.q);if(e.expect===null){abstN++;if(a.abstain)abstOk++}
 else if(!a.abstain){citN++;if(a.citation.toLowerCase().includes(DOCS.find(d=>d.id===e.expect).title.split(' ')[0].toLowerCase())){citP++;correct++}}}
 return{total:EVAL.length,citationPrecision:citN?Math.round(citP/citN*100):0,abstentionAccuracy:abstN?Math.round(abstOk/abstN*100):0,correct};}
