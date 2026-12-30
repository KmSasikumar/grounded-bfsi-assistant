import React,{useState} from 'react';import{createRoot}from'react-dom/client';import{answer,evaluate,DOCS}from'./engine.js';
function App(){const[q,setQ]=useState('');const[log,setLog]=useState([]);const ev=evaluate();
 const ask=()=>{if(!q.trim())return;setLog([{q,a:answer(q)},...log]);setQ('')};
 return <main style={{fontFamily:'system-ui',maxWidth:760,margin:'0 auto',padding:20}}>
 <h1>Grounded BFSI Assistant</h1><p>I answer only from approved documents, cite every answer, and abstain when I don't know. No personalised advice.</p>
 <section style={{background:'#eef4ff',padding:16,borderRadius:12}}><h2>Evaluation</h2>
 <p>{ev.total} questions · Citation precision {ev.citationPrecision}% · Abstention accuracy {ev.abstentionAccuracy}% · Correct {ev.correct}</p>
 <p>Baseline RAG Eval: Citation P 87.5%, R 100%, Abstention 100%.</p></section>
 <div style={{display:'flex',gap:8,margin:'16px 0'}}><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&ask()} placeholder="Ask about fees, KYC, loans…" style={{flex:1,padding:12}}/><button onClick={ask}>Ask</button></div>
 {['What is debit card annual fee?','What is crypto trading fee?'].map(s=><button key={s} onClick={()=>setQ(s)} style={{marginRight:8}}>{s}</button>)}
 {log.map((x,i)=><article key={i} style={{border:'1px solid #ddd',borderRadius:12,padding:16,marginTop:12}}><b>{x.q}</b><p>{x.a.text}</p>{x.a.citation&&<small>Source: {x.a.citation} · confidence {x.a.score.toFixed(2)}</small>}</article>)}
 <h2>Approved documents</h2><ul>{DOCS.map(d=><li key={d.id}>{d.title} — {d.version}</li>)}</ul>
 <footer>Built by K. Sasikumar Yadav, July 2026 graduate, Vellore Institute of Technology.</footer></main>}
createRoot(document.getElementById('root')).render(<App/>);
