import { useState } from 'react';
import { LayoutDashboard, Server, Bike, Package, AlertTriangle, Bot, Radio } from 'lucide-react';
import Overview  from './views/Overview';
import Services  from './views/Services';
import Riders    from './views/Riders';
import Orders    from './views/Orders';
import Incidents from './views/Incidents';
import Agent     from './views/Agent';
import { INCIDENTS } from './data';
import './index.css';

const VIEWS = [
  { id:'overview',  label:'Overview',  icon:LayoutDashboard },
  { id:'services',  label:'Services',  icon:Server },
  { id:'riders',    label:'Riders',    icon:Bike },
  { id:'orders',    label:'Orders',    icon:Package },
  { id:'incidents', label:'Incidents', icon:AlertTriangle, badge: INCIDENTS.filter(i=>i.status!=='resolved').length },
  { id:'agent',     label:'AI Agent',  icon:Bot },
];

const VIEW_COMPONENTS = { overview:Overview, services:Services, riders:Riders, orders:Orders, incidents:Incidents, agent:Agent };

export default function App() {
  const [active, setActive] = useState('overview');
  const View = VIEW_COMPONENTS[active];
  const downCount = 1;

  return (
    <div style={{ display:'flex', height:'100vh', background:'var(--bg)', overflow:'hidden' }}>
      <aside style={{ width:210, minWidth:210, background:'var(--bg2)', borderRight:'1px solid var(--border)', display:'flex', flexDirection:'column' }}>
        <div style={{ padding:'18px 16px 14px', borderBottom:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:30, height:30, borderRadius:6, background:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Radio size={15} color="#000" />
            </div>
            <div>
              <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:16, color:'var(--text)', letterSpacing:'-0.02em', lineHeight:1 }}>RUNNS</div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.12em', marginTop:2 }}>OPS CENTER</div>
            </div>
          </div>
        </div>
        <nav style={{ flex:1, padding:'10px 8px', display:'flex', flexDirection:'column', gap:2 }}>
          {VIEWS.map(v=>{
            const Icon = v.icon;
            const isActive = active === v.id;
            return (
              <button key={v.id} onClick={()=>setActive(v.id)} style={{
                display:'flex', alignItems:'center', gap:10, padding:'8px 10px', borderRadius:4,
                background: isActive ? 'rgba(240,165,0,0.08)' : 'transparent',
                border: `1px solid ${isActive?'rgba(240,165,0,0.2)':'transparent'}`,
                color: isActive ? 'var(--accent)' : 'var(--text3)',
                fontSize:12, fontFamily:'var(--font-mono)', cursor:'pointer', transition:'all 0.15s', textAlign:'left',
              }}>
                <Icon size={15} />
                <span style={{ flex:1 }}>{v.label}</span>
                {v.badge > 0 && (
                  <span style={{ fontSize:10, fontWeight:700, background:'rgba(239,68,68,0.12)', color:'var(--red)', border:'1px solid rgba(239,68,68,0.2)', borderRadius:10, padding:'1px 6px', minWidth:18, textAlign:'center' }}>
                    {v.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
        <div style={{ padding:'12px 14px', borderTop:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:4 }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--red)' }} />
            <span style={{ fontSize:10, color:'var(--red)', fontFamily:'var(--font-mono)', fontWeight:600, letterSpacing:'0.08em' }}>1 SERVICE DOWN</span>
          </div>
          <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)' }}>v1.0.0 · Lagos / Abuja</div>
        </div>
      </aside>

      <main style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <header style={{ padding:'12px 20px', borderBottom:'1px solid var(--border)', background:'var(--bg2)', display:'flex', alignItems:'center', gap:12, flexShrink:0 }}>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:15, color:'var(--text)', flex:1 }}>
            {VIEWS.find(v=>v.id===active)?.label}
          </span>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text3)' }}>
            {new Date().toLocaleString('en-NG', { weekday:'short', hour:'2-digit', minute:'2-digit', hour12:true })}
          </div>
        </header>
        <div style={{ flex:1, overflow:'auto', padding:'18px 20px' }}>
          <View />
        </div>
      </main>
    </div>
  );
}
