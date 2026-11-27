import { useState, useRef, useEffect } from 'react';
import { SERVICES, RIDERS, ORDERS, INCIDENTS } from '../data';
import { Send, Bot, User, Zap } from 'lucide-react';

const SYSTEM_PROMPT = `You are the Rydex Ops Agent — an expert AI for the Rydex delivery and logistics platform based in Lagos/Abuja, Nigeria.

CURRENT SYSTEM STATE:
${JSON.stringify({ SERVICES, RIDERS, ORDERS, INCIDENTS }, null, 2)}

Your capabilities:
- Real-time service health monitoring and incident triage
- Rider dispatch recommendations (Haversine-aware, zone-based)
- Order pipeline analysis and bottleneck detection
- Incident severity assessment and remediation steps
- Operational metrics and system anomaly detection

Tone: concise, technical, actionable. Use specific names, IDs, and metrics from the data above. Never fabricate data not present in the state. Format responses clearly with short paragraphs or bullet points.`;

const QUICK_ACTIONS = [
  { label: 'System status summary', prompt: 'Give me a full system status summary right now.' },
  { label: 'Dispatch recommendation', prompt: 'Which riders should I dispatch for the unassigned pending orders?' },
  { label: 'Triage incidents', prompt: 'Triage all open incidents by priority and suggest immediate actions.' },
  { label: 'Order bottlenecks', prompt: 'Are there any bottlenecks in the current order pipeline?' },
  { label: 'Why is tracking down?', prompt: 'What could be causing tracking-service to be down and how do I fix it?' },
  { label: 'Fleet efficiency', prompt: 'How efficiently is the rider fleet being utilized right now?' },
];

export default function Agent() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "I'm the Rydex Ops Agent. I have full visibility into your 10 microservices, rider fleet, order pipeline, and incident log.\n\nI'm seeing **1 service down** (tracking-service), **2 degraded** (dispatch, rider), **2 unassigned orders**, and **3 open incidents**. What do you need?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  async function send(text) {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');
    const next = [...messages, { role: 'user', content: msg }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: next.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.content?.find(b => b.type === 'text')?.text || 'No response received.';
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Network error. Please try again.' }]);
    }
    setLoading(false);
  }

  function renderContent(text) {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**'))
        return <div key={i} style={{ fontWeight:600, color:'var(--text)', marginBottom:4 }}>{line.replace(/\*\*/g,'')}</div>;
      if (line.startsWith('- ') || line.startsWith('• '))
        return <div key={i} style={{ paddingLeft:12, color:'var(--text2)', marginBottom:3 }}>· {line.slice(2)}</div>;
      const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--text)">$1</strong>');
      return line ? <div key={i} style={{ marginBottom:3, color:'var(--text2)', lineHeight:1.6 }} dangerouslySetInnerHTML={{__html:bold}} /> : <div key={i} style={{ height:6 }} />;
    });
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', gap:14 }}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
        {QUICK_ACTIONS.slice(0,3).map(q=>(
          <button key={q.label} onClick={()=>send(q.prompt)} style={{
            padding:'9px 12px', borderRadius:4, fontSize:11, fontFamily:'var(--font-mono)',
            background:'var(--bg3)', border:'1px solid var(--border)', color:'var(--text2)',
            cursor:'pointer', textAlign:'left', transition:'all 0.15s', display:'flex', alignItems:'center', gap:6,
          }}
          onMouseEnter={e=>{e.target.style.borderColor='var(--accent)';e.target.style.color='var(--accent)'}}
          onMouseLeave={e=>{e.target.style.borderColor='var(--border)';e.target.style.color='var(--text2)'}}
          ><Zap size={11} />{q.label}</button>
        ))}
        {QUICK_ACTIONS.slice(3).map(q=>(
          <button key={q.label} onClick={()=>send(q.prompt)} style={{
            padding:'9px 12px', borderRadius:4, fontSize:11, fontFamily:'var(--font-mono)',
            background:'var(--bg3)', border:'1px solid var(--border)', color:'var(--text2)',
            cursor:'pointer', textAlign:'left', transition:'all 0.15s', display:'flex', alignItems:'center', gap:6,
          }}
          onMouseEnter={e=>{e.target.style.borderColor='var(--accent)';e.target.style.color='var(--accent)'}}
          onMouseLeave={e=>{e.target.style.borderColor='var(--border)';e.target.style.color='var(--text2)'}}
          ><Zap size={11} />{q.label}</button>
        ))}
      </div>

      <div style={{ flex:1, background:'var(--bg2)', border:'1px solid var(--border)', borderRadius:4, overflow:'hidden', display:'flex', flexDirection:'column', minHeight:0 }}>
        <div style={{ padding:'8px 14px', borderBottom:'1px solid var(--border)', background:'var(--bg3)', display:'flex', alignItems:'center', gap:8 }}>
          <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--green)' }} />
          <span style={{ fontSize:10, fontWeight:600, letterSpacing:'0.1em', color:'var(--text3)' }}>RYDEX OPS AGENT · CLAUDE SONNET</span>
        </div>

        <div style={{ flex:1, overflowY:'auto', padding:'16px 14px', display:'flex', flexDirection:'column', gap:14 }}>
          {messages.map((m,i)=>(
            <div key={i} style={{ display:'flex', gap:10, flexDirection: m.role==='user'?'row-reverse':'row', alignItems:'flex-start' }}>
              <div style={{
                width:28, height:28, borderRadius:'50%', flexShrink:0,
                background: m.role==='user'?'var(--accent)22':'var(--bg4)',
                border: `1px solid ${m.role==='user'?'var(--accent)44':'var(--border)'}`,
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                {m.role==='user' ? <User size={13} color="var(--accent)" /> : <Bot size={13} color="var(--text3)" />}
              </div>
              <div style={{
                maxWidth:'80%', background: m.role==='user'?'var(--bg4)':'var(--bg3)',
                border:'1px solid var(--border)', borderRadius:4, padding:'10px 14px',
                fontSize:12, lineHeight:1.6,
              }}>
                {m.role==='user'
                  ? <span style={{ color:'var(--text)' }}>{m.content}</span>
                  : renderContent(m.content)
                }
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
              <div style={{ width:28, height:28, borderRadius:'50%', background:'var(--bg4)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <Bot size={13} color="var(--text3)" />
              </div>
              <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:4, padding:'10px 14px', display:'flex', gap:5, alignItems:'center' }}>
                {[0,1,2].map(n=>(
                  <div key={n} style={{ width:5, height:5, borderRadius:'50%', background:'var(--text3)', animation:`pulse 1.2s ${n*0.2}s infinite` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div style={{ padding:'10px 14px', borderTop:'1px solid var(--border)', display:'flex', gap:8 }}>
          <input
            value={input}
            onChange={e=>setInput(e.target.value)}
            onKeyDown={e=>e.key==='Enter'&&send()}
            placeholder="Ask about services, riders, orders, incidents..."
            disabled={loading}
            style={{
              flex:1, background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:4,
              padding:'9px 12px', color:'var(--text)', fontFamily:'var(--font-mono)', fontSize:12,
              outline:'none',
            }}
          />
          <button
            onClick={()=>send()}
            disabled={loading}
            style={{
              width:38, height:38, borderRadius:4, background: loading?'var(--bg4)':'var(--accent)',
              border:'none', display:'flex', alignItems:'center', justifyContent:'center', cursor: loading?'default':'pointer',
              transition:'background 0.15s',
            }}
          >
            <Send size={14} color={loading?'var(--text3)':'#000'} />
          </button>
        </div>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:0.3;transform:scale(0.8)}50%{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}
