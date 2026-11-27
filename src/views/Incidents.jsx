import { useState } from 'react';
import { INCIDENTS } from '../data';
import { Badge, StatCard, Panel } from '../components/ui';
import { AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';

function SevIcon({ sev }) {
  if (sev==='critical') return <AlertCircle size={14} color="var(--red)" />;
  if (sev==='high')     return <AlertTriangle size={14} color="#f97316" />;
  if (sev==='medium')   return <AlertTriangle size={14} color="var(--yellow)" />;
  return <Info size={14} color="var(--blue)" />;
}

export default function Incidents() {
  const [selected, setSelected] = useState(null);

  const critical   = INCIDENTS.filter(i=>i.sev==='critical').length;
  const high       = INCIDENTS.filter(i=>i.sev==='high').length;
  const open       = INCIDENTS.filter(i=>i.status!=='resolved').length;
  const resolved   = INCIDENTS.filter(i=>i.status==='resolved').length;

  const sel = selected !== null ? INCIDENTS[selected] : null;

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
        <StatCard label="TOTAL INCIDENTS"  value={INCIDENTS.length}  icon={AlertTriangle} />
        <StatCard label="CRITICAL"         value={critical}  color={critical>0?'var(--red)':'var(--text)'}    icon={AlertCircle} />
        <StatCard label="OPEN"             value={open}      color={open>0?'var(--yellow)':'var(--text)'}     icon={AlertTriangle} />
        <StatCard label="RESOLVED"         value={resolved}  color="var(--green)"                             icon={CheckCircle} />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        <Panel title="INCIDENT LOG">
          <div>
            {INCIDENTS.map((inc,i)=>(
              <div
                key={inc.id}
                onClick={()=>setSelected(i===selected?null:i)}
                style={{
                  padding:'12px 16px', borderBottom:'1px solid var(--border)', cursor:'pointer',
                  background: selected===i ? 'var(--bg3)' : 'transparent',
                  borderLeft: selected===i ? '2px solid var(--accent)' : '2px solid transparent',
                  transition:'background 0.15s',
                }}
              >
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:5 }}>
                  <SevIcon sev={inc.sev} />
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'var(--text3)' }}>{inc.id}</span>
                  <Badge status={inc.sev} />
                  <Badge status={inc.status} />
                  <span style={{ fontSize:10, color:'var(--text3)', marginLeft:'auto' }}>{inc.time}</span>
                </div>
                <div style={{ fontSize:13, color:'var(--text)', fontWeight:500, marginBottom:3 }}>{inc.title}</div>
                <div style={{ fontSize:11, color:'var(--text3)' }}>Assigned: {inc.assigned}</div>
              </div>
            ))}
          </div>
        </Panel>

        <div>
          {sel ? (
            <Panel title={`INCIDENT DETAIL — ${sel.id}`}>
              <div style={{ padding:16, display:'flex', flexDirection:'column', gap:14 }}>
                <div>
                  <div style={{ fontSize:10, color:'var(--text3)', letterSpacing:'0.08em', fontWeight:600, marginBottom:6 }}>TITLE</div>
                  <div style={{ fontSize:14, color:'var(--text)', fontWeight:500 }}>{sel.title}</div>
                </div>
                <div style={{ display:'flex', gap:10 }}>
                  <div>
                    <div style={{ fontSize:10, color:'var(--text3)', letterSpacing:'0.08em', fontWeight:600, marginBottom:4 }}>SEVERITY</div>
                    <Badge status={sel.sev} />
                  </div>
                  <div>
                    <div style={{ fontSize:10, color:'var(--text3)', letterSpacing:'0.08em', fontWeight:600, marginBottom:4 }}>STATUS</div>
                    <Badge status={sel.status} />
                  </div>
                  <div>
                    <div style={{ fontSize:10, color:'var(--text3)', letterSpacing:'0.08em', fontWeight:600, marginBottom:4 }}>REPORTED</div>
                    <span style={{ fontSize:12, color:'var(--text2)' }}>{sel.time}</span>
                  </div>
                  <div>
                    <div style={{ fontSize:10, color:'var(--text3)', letterSpacing:'0.08em', fontWeight:600, marginBottom:4 }}>ASSIGNED TO</div>
                    <span style={{ fontSize:12, color:'var(--text2)' }}>{sel.assigned}</span>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:10, color:'var(--text3)', letterSpacing:'0.08em', fontWeight:600, marginBottom:6 }}>DESCRIPTION</div>
                  <div style={{ fontSize:12, color:'var(--text2)', lineHeight:1.7, background:'var(--bg3)', padding:'10px 12px', borderRadius:4, border:'1px solid var(--border)' }}>
                    {sel.desc}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:10, color:'var(--text3)', letterSpacing:'0.08em', fontWeight:600, marginBottom:8 }}>SUGGESTED ACTIONS</div>
                  {sel.sev==='critical' && (
                    <ul style={{ paddingLeft:16, display:'flex', flexDirection:'column', gap:6 }}>
                      <li style={{ fontSize:12, color:'var(--text2)' }}>Inspect pod logs: <code style={{ color:'var(--accent)', fontFamily:'var(--font-mono)' }}>kubectl logs rydex-tracking-7d9f</code></li>
                      <li style={{ fontSize:12, color:'var(--text2)' }}>Check OOM kill events in container runtime</li>
                      <li style={{ fontSize:12, color:'var(--text2)' }}>Manually reassign affected orders to available riders</li>
                      <li style={{ fontSize:12, color:'var(--text2)' }}>Consider scaling pod replicas temporarily</li>
                    </ul>
                  )}
                  {sel.sev==='high' && (
                    <ul style={{ paddingLeft:16, display:'flex', flexDirection:'column', gap:6 }}>
                      <li style={{ fontSize:12, color:'var(--text2)' }}>Check Redis connection pool utilization</li>
                      <li style={{ fontSize:12, color:'var(--text2)' }}>Review recent deployment changes</li>
                      <li style={{ fontSize:12, color:'var(--text2)' }}>Increase pool size in config if needed</li>
                    </ul>
                  )}
                  {(sel.sev==='medium'||sel.sev==='low') && (
                    <ul style={{ paddingLeft:16, display:'flex', flexDirection:'column', gap:6 }}>
                      <li style={{ fontSize:12, color:'var(--text2)' }}>Review related service logs</li>
                      <li style={{ fontSize:12, color:'var(--text2)' }}>Monitor for recurrence</li>
                      {sel.status==='resolved' && <li style={{ fontSize:12, color:'var(--green)' }}>Incident resolved — no action needed</li>}
                    </ul>
                  )}
                </div>
              </div>
            </Panel>
          ) : (
            <div style={{ height:'100%', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:10, color:'var(--text3)' }}>
              <AlertTriangle size={32} strokeWidth={1} />
              <span style={{ fontSize:12 }}>Select an incident to view details</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
