import { useState } from 'react';
import { ORDERS, ORDER_TREND } from '../data';
import { Badge, StatCard, Panel } from '../components/ui';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Package, MapPin, Clock } from 'lucide-react';

export default function Orders() {
  const [filter, setFilter] = useState('all');

  const counts = {
    all:       ORDERS.length,
    transit:   ORDERS.filter(o=>o.status==='transit').length,
    pending:   ORDERS.filter(o=>o.status==='pending').length,
    delivered: ORDERS.filter(o=>o.status==='delivered').length,
    failed:    ORDERS.filter(o=>o.status==='failed').length,
  };

  const filtered = filter==='all' ? ORDERS : ORDERS.filter(o=>o.status===filter);
  const totalRevenue = ORDERS.filter(o=>o.status==='delivered').reduce((s,o)=>s+o.amount,0);
  const avgOrder = Math.round(ORDERS.reduce((s,o)=>s+o.amount,0)/ORDERS.length);

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:10 }}>
        <StatCard label="TOTAL ORDERS"    value={counts.all}                                          icon={Package} />
        <StatCard label="IN TRANSIT"      value={counts.transit}    color="var(--blue)"               icon={Package} />
        <StatCard label="PENDING"         value={counts.pending}    color={counts.pending>0?'var(--yellow)':'var(--text)'} icon={Clock} />
        <StatCard label="DELIVERED"       value={counts.delivered}  color="var(--green)"              icon={Package} />
        <StatCard label="FAILED"          value={counts.failed}     color={counts.failed>0?'var(--red)':'var(--text)'}    icon={Package} />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.7fr 1fr', gap:14 }}>
        <Panel
          title="ORDER PIPELINE"
          action={
            <div style={{ display:'flex', gap:4 }}>
              {['all','transit','pending','delivered','failed'].map(f=>(
                <button key={f} onClick={()=>setFilter(f)} style={{
                  padding:'3px 9px', borderRadius:2, fontSize:10, fontWeight:600, letterSpacing:'0.06em',
                  background: filter===f ? 'var(--accent)' : 'transparent',
                  color: filter===f ? '#000' : 'var(--text3)',
                  border: `1px solid ${filter===f?'var(--accent)':'var(--border)'}`,
                  cursor:'pointer', fontFamily:'var(--font-mono)',
                }}>{f.toUpperCase()}</button>
              ))}
            </div>
          }
        >
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ borderBottom:'1px solid var(--border)' }}>
                {['ORDER ID','CUSTOMER','RIDER','STATUS','AMOUNT','ETA'].map(h=>(
                  <th key={h} style={{ padding:'8px 14px', textAlign:'left', fontSize:10, color:'var(--text3)', fontWeight:600, letterSpacing:'0.08em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(o=>(
                <tr key={o.id} style={{ borderBottom:'1px solid var(--border)' }}>
                  <td style={{ padding:'9px 14px', fontFamily:'var(--font-mono)', fontSize:11, color:'var(--accent)' }}>{o.id}</td>
                  <td style={{ padding:'9px 14px', fontSize:12, color:'var(--text)' }}>{o.customer}</td>
                  <td style={{ padding:'9px 14px', fontSize:11, color: o.rider==='—'?'var(--red)':'var(--text2)' }}>{o.rider}</td>
                  <td style={{ padding:'9px 14px' }}><Badge status={o.status} /></td>
                  <td style={{ padding:'9px 14px', fontFamily:'var(--font-mono)', fontSize:12, color:'var(--text)', fontWeight:500 }}>₦{o.amount.toLocaleString()}</td>
                  <td style={{ padding:'9px 14px', fontSize:11, color: o.status==='pending'?'var(--yellow)':o.status==='failed'?'var(--red)':'var(--text2)' }}>
                    {o.eta==='Unassigned' ? <span style={{ color:'var(--red)' }}>Unassigned</span> : o.eta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            <StatCard label="REVENUE TODAY" value={`₦${(totalRevenue/1000).toFixed(1)}k`} color="var(--accent)" />
            <StatCard label="AVG ORDER" value={`₦${avgOrder.toLocaleString()}`} />
          </div>
          <Panel title="WEEKLY TREND">
            <div style={{ padding:'16px 4px 8px' }}>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={ORDER_TREND} barSize={8} barGap={2}>
                  <XAxis dataKey="t" tick={{ fontSize:10, fill:'#555b6a', fontFamily:'IBM Plex Mono' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize:10, fill:'#555b6a', fontFamily:'IBM Plex Mono' }} axisLine={false} tickLine={false} width={28} />
                  <Tooltip contentStyle={{ background:'#151820', border:'1px solid rgba(255,255,255,0.1)', borderRadius:4, fontFamily:'IBM Plex Mono', fontSize:11 }} />
                  <Legend wrapperStyle={{ fontSize:10, fontFamily:'IBM Plex Mono', paddingTop:8 }} />
                  <Bar dataKey="delivered" fill="#22c55e" radius={[2,2,0,0]} />
                  <Bar dataKey="placed"    fill="#3b82f6" radius={[2,2,0,0]} />
                  <Bar dataKey="failed"    fill="#ef4444" radius={[2,2,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
