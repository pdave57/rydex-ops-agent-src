import { useState } from 'react';
import { RIDERS } from '../data';
import { Badge, StatCard, Panel } from '../components/ui';
import { Users, Bike, MapPin, Star } from 'lucide-react';

function Avatar({ init, status }) {
  const bg = status==='available'?'#22c55e22':status==='on-delivery'?'#3b82f622':'#55556622';
  const col= status==='available'?'#22c55e':status==='on-delivery'?'#3b82f6':'#555b6a';
  return (
    <div style={{ width:34, height:34, borderRadius:'50%', background:bg, border:`1.5px solid ${col}44`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:11, fontWeight:700, color:col, fontFamily:'var(--font-display)' }}>
      {init}
    </div>
  );
}

export default function Riders() {
  const [filter, setFilter] = useState('all');

  const counts = {
    all: RIDERS.length,
    available: RIDERS.filter(r=>r.status==='available').length,
    'on-delivery': RIDERS.filter(r=>r.status==='on-delivery').length,
    offline: RIDERS.filter(r=>r.status==='offline').length,
  };

  const filtered = filter==='all' ? RIDERS : RIDERS.filter(r=>r.status===filter);

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
        <StatCard label="TOTAL RIDERS"    value={RIDERS.length}                                                   icon={Users} />
        <StatCard label="AVAILABLE"       value={counts.available}    color="var(--green)"  sub="ready to dispatch" icon={Users} />
        <StatCard label="ON DELIVERY"     value={counts['on-delivery']} color="var(--blue)" sub="active deliveries"  icon={Bike} />
        <StatCard label="OFFLINE"         value={counts.offline}      color="var(--text3)"  sub="not on shift"       icon={MapPin} />
      </div>

      <Panel
        title="RIDER FLEET"
        action={
          <div style={{ display:'flex', gap:4 }}>
            {['all','available','on-delivery','offline'].map(f=>(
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
              {['RIDER','ZONE','STATUS','VEHICLE','RATING','ORDERS TODAY','ACTIVE ORDERS'].map(h=>(
                <th key={h} style={{ padding:'8px 14px', textAlign:'left', fontSize:10, color:'var(--text3)', fontWeight:600, letterSpacing:'0.08em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(r=>(
              <tr key={r.id} style={{ borderBottom:'1px solid var(--border)', opacity: r.status==='offline'?0.5:1 }}>
                <td style={{ padding:'10px 14px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <Avatar init={r.init} status={r.status} />
                    <div>
                      <div style={{ fontSize:13, color:'var(--text)', fontWeight:500 }}>{r.name}</div>
                      <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)' }}>{r.id}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding:'10px 14px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:5 }}>
                    <MapPin size={11} color="var(--text3)" />
                    <span style={{ fontSize:12, color:'var(--text2)' }}>{r.zone}</span>
                  </div>
                </td>
                <td style={{ padding:'10px 14px' }}><Badge status={r.status} /></td>
                <td style={{ padding:'10px 14px', fontSize:12, color:'var(--text2)' }}>{r.vehicle}</td>
                <td style={{ padding:'10px 14px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                    <Star size={11} fill="var(--accent)" color="var(--accent)" />
                    <span style={{ fontSize:12, color:'var(--text)', fontFamily:'var(--font-mono)' }}>{r.rating}</span>
                  </div>
                </td>
                <td style={{ padding:'10px 14px', fontFamily:'var(--font-mono)', fontSize:12, color:'var(--text2)', textAlign:'center' }}>{r.ordersToday}</td>
                <td style={{ padding:'10px 14px', fontFamily:'var(--font-mono)', fontSize:12, color: r.orders>3?'var(--yellow)':'var(--text2)', textAlign:'center', fontWeight: r.orders>3?600:400 }}>{r.orders}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
