import { SERVICES, THROUGHPUT_DATA } from '../data';
import { Badge, Panel, MiniBar, StatCard } from '../components/ui';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CheckCircle, AlertTriangle, XCircle, Zap } from 'lucide-react';

export default function Services() {
  const ok   = SERVICES.filter(s=>s.status==='ok').length;
  const warn = SERVICES.filter(s=>s.status==='warn').length;
  const down = SERVICES.filter(s=>s.status==='down').length;

  const latencyData = SERVICES.filter(s=>s.status!=='down').map(s=>({ name:s.name.replace('-service','').replace('-gateway','·gw'), ms:s.latency }));

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
        <StatCard label="TOTAL SERVICES"   value={SERVICES.length} sub="microservices"      icon={Zap} />
        <StatCard label="OPERATIONAL"      value={ok}   sub="healthy"   color="var(--green)"  icon={CheckCircle} />
        <StatCard label="DEGRADED"         value={warn} sub="high latency / warn" color="var(--yellow)" icon={AlertTriangle} />
        <StatCard label="DOWN"             value={down} sub="not responding"      color={down>0?'var(--red)':'var(--text)'} icon={XCircle} />
      </div>

      <Panel title="SERVICE REGISTRY">
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ borderBottom:'1px solid var(--border)' }}>
              {['SERVICE','STATUS','LATENCY','UPTIME','CPU USAGE','MEM USAGE','REQ/MIN'].map(h=>(
                <th key={h} style={{ padding:'8px 14px', textAlign:'left', fontSize:10, color:'var(--text3)', fontWeight:600, letterSpacing:'0.08em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SERVICES.map(s=>(
              <tr key={s.id} style={{ borderBottom:'1px solid var(--border)', opacity: s.status==='down'?0.6:1 }}>
                <td style={{ padding:'10px 14px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <div style={{ width:6, height:6, borderRadius:'50%', background: s.status==='ok'?'var(--green)':s.status==='warn'?'var(--yellow)':'var(--red)', flexShrink:0 }} />
                    <span style={{ fontFamily:'var(--font-mono)', fontSize:12, color:'var(--text)' }}>{s.name}</span>
                  </div>
                </td>
                <td style={{ padding:'10px 14px' }}><Badge status={s.status} /></td>
                <td style={{ padding:'10px 14px' }}>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:12, color: s.latency>100?'var(--yellow)':s.latency===0?'var(--red)':'var(--green)' }}>
                    {s.latency ? `${s.latency}ms` : '—'}
                  </span>
                </td>
                <td style={{ padding:'10px 14px', fontFamily:'var(--font-mono)', fontSize:12, color:'var(--text2)' }}>{s.uptime}%</td>
                <td style={{ padding:'10px 14px', minWidth:120 }}>
                  {s.cpu ? <MiniBar value={s.cpu} /> : <span style={{ color:'var(--text3)', fontSize:11 }}>—</span>}
                </td>
                <td style={{ padding:'10px 14px', minWidth:120 }}>
                  {s.mem ? <MiniBar value={s.mem} /> : <span style={{ color:'var(--text3)', fontSize:11 }}>—</span>}
                </td>
                <td style={{ padding:'10px 14px', fontFamily:'var(--font-mono)', fontSize:12, color:'var(--text2)' }}>
                  {s.req ? s.req.toLocaleString() : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      <Panel title="SERVICE LATENCY — P95 (ms)">
        <div style={{ padding:'16px 8px 8px' }}>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={latencyData} barSize={18}>
              <XAxis dataKey="name" tick={{ fontSize:10, fill:'#555b6a', fontFamily:'IBM Plex Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:10, fill:'#555b6a', fontFamily:'IBM Plex Mono' }} axisLine={false} tickLine={false} width={36} />
              <Tooltip
                contentStyle={{ background:'#151820', border:'1px solid rgba(255,255,255,0.1)', borderRadius:4, fontFamily:'IBM Plex Mono', fontSize:11 }}
                labelStyle={{ color:'#8b909e' }} itemStyle={{ color:'#f0a500' }}
              />
              <Bar dataKey="ms" radius={[2,2,0,0]}>
                {latencyData.map((e,i)=>(
                  <Cell key={i} fill={e.ms>100?'#f59e0b':e.ms>50?'#f0a500':'#22c55e'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </div>
  );
}
