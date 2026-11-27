import { SERVICES, RIDERS, ORDERS, INCIDENTS, THROUGHPUT_DATA } from '../data';
import { Badge, StatCard, Panel, MiniBar } from '../components/ui';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Users, Package, AlertTriangle, CheckCircle, Radio } from 'lucide-react';

export default function Overview() {
  const online   = RIDERS.filter(r => r.status !== 'offline').length;
  const transit  = ORDERS.filter(o => o.status === 'transit').length;
  const pending  = ORDERS.filter(o => o.status === 'pending').length;
  const downSvcs = SERVICES.filter(s => s.status === 'down').length;
  const openInc  = INCIDENTS.filter(i => i.status !== 'resolved').length;
  const todayOrders = ORDERS.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10 }}>
        <StatCard label="ACTIVE RIDERS"     value={online}       sub={`of ${RIDERS.length} total`}    color="var(--green)"  icon={Users} />
        <StatCard label="IN TRANSIT"        value={transit}      sub="live deliveries"                color="var(--blue)"   icon={Radio} />
        <StatCard label="PENDING ASSIGN"    value={pending}      sub="need rider"                     color={pending>1?'var(--yellow)':'var(--text)'} icon={Package} />
        <StatCard label="SERVICES DOWN"     value={downSvcs}     sub={`of ${SERVICES.length} svcs`}   color={downSvcs>0?'var(--red)':'var(--text)'}   icon={AlertTriangle} />
        <StatCard label="OPEN INCIDENTS"    value={openInc}      sub="unresolved"                     color={openInc>0?'var(--red)':'var(--text)'}    icon={Activity} />
      </div>

      <Panel title="REQUEST THROUGHPUT — LAST 24H">
        <div style={{ padding: '16px 8px 8px' }}>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={THROUGHPUT_DATA}>
              <defs>
                <linearGradient id="reqGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"   stopColor="#f0a500" stopOpacity={0.25} />
                  <stop offset="95%"  stopColor="#f0a500" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" tick={{ fontSize:10, fill:'#555b6a', fontFamily:'IBM Plex Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:10, fill:'#555b6a', fontFamily:'IBM Plex Mono' }} axisLine={false} tickLine={false} width={40} />
              <Tooltip
                contentStyle={{ background:'#151820', border:'1px solid rgba(255,255,255,0.1)', borderRadius:4, fontFamily:'IBM Plex Mono', fontSize:11 }}
                labelStyle={{ color:'#8b909e' }} itemStyle={{ color:'#f0a500' }}
              />
              <Area type="monotone" dataKey="req" stroke="#f0a500" strokeWidth={1.5} fill="url(#reqGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 14 }}>
        <Panel title="RECENT ORDERS">
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ borderBottom:'1px solid var(--border)' }}>
                {['ORDER ID','CUSTOMER','RIDER','STATUS','ETA'].map(h=>(
                  <th key={h} style={{ padding:'8px 14px', textAlign:'left', fontSize:10, color:'var(--text3)', fontWeight:600, letterSpacing:'0.08em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ORDERS.slice(0,5).map(o=>(
                <tr key={o.id} style={{ borderBottom:'1px solid var(--border)' }}>
                  <td style={{ padding:'9px 14px', fontFamily:'var(--font-mono)', fontSize:11, color:'var(--accent)' }}>{o.id}</td>
                  <td style={{ padding:'9px 14px', fontSize:12, color:'var(--text)' }}>{o.customer}</td>
                  <td style={{ padding:'9px 14px', fontSize:11, color:'var(--text2)' }}>{o.rider}</td>
                  <td style={{ padding:'9px 14px' }}><Badge status={o.status} /></td>
                  <td style={{ padding:'9px 14px', fontSize:11, color:'var(--text2)' }}>{o.eta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel title="ACTIVE INCIDENTS">
          <div style={{ padding:'4px 0' }}>
            {INCIDENTS.filter(i=>i.status!=='resolved').map(inc=>(
              <div key={inc.id} style={{ padding:'10px 16px', borderBottom:'1px solid var(--border)', display:'flex', flexDirection:'column', gap:5 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <Badge status={inc.sev} />
                  <span style={{ fontSize:12, color:'var(--text)', flex:1 }}>{inc.title}</span>
                  <span style={{ fontSize:10, color:'var(--text3)' }}>{inc.time}</span>
                </div>
                <div style={{ fontSize:11, color:'var(--text3)', lineHeight:1.5 }}>{inc.desc.substring(0,90)}…</div>
              </div>
            ))}
            {INCIDENTS.filter(i=>i.status==='resolved').slice(0,1).map(inc=>(
              <div key={inc.id} style={{ padding:'10px 16px', opacity:0.5, display:'flex', alignItems:'center', gap:8 }}>
                <CheckCircle size={12} color="var(--green)" />
                <span style={{ fontSize:11, color:'var(--text2)' }}>{inc.id} — {inc.title}</span>
                <span style={{ fontSize:10, color:'var(--text3)', marginLeft:'auto' }}>resolved</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
