import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0A0C0F",
  bgCard: "#12151A",
  bgCardHover: "#1A1E26",
  bgSurface: "#1E2330",
  accent: "#E8A020",
  accentDim: "#B87D18",
  accentGlow: "rgba(232,160,32,0.15)",
  text: "#F0F2F7",
  textMuted: "#8B91A0",
  textDim: "#555D6E",
  border: "rgba(255,255,255,0.06)",
  borderHover: "rgba(255,255,255,0.12)",
  success: "#22C55E",
  danger: "#EF4444",
  warning: "#F59E0B",
  info: "#3B82F6",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${COLORS.bg}; color: ${COLORS.text}; font-family: 'DM Sans', sans-serif; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 2px; }
  .syne { font-family: 'Syne', sans-serif; }
  .btn { display:inline-flex; align-items:center; gap:6px; padding:8px 16px; border-radius:8px; border:none; cursor:pointer; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500; transition:all .15s; }
  .btn-primary { background:${COLORS.accent}; color:#000; }
  .btn-primary:hover { background:${COLORS.accentDim}; transform:translateY(-1px); }
  .btn-ghost { background:transparent; color:${COLORS.textMuted}; border:1px solid ${COLORS.border}; }
  .btn-ghost:hover { background:${COLORS.bgSurface}; color:${COLORS.text}; border-color:${COLORS.borderHover}; }
  .btn-danger { background:rgba(239,68,68,0.15); color:${COLORS.danger}; border:1px solid rgba(239,68,68,0.2); }
  .btn-danger:hover { background:rgba(239,68,68,0.25); }
  .card { background:${COLORS.bgCard}; border:1px solid ${COLORS.border}; border-radius:12px; }
  .card:hover { border-color:${COLORS.borderHover}; }
  input, select, textarea { background:${COLORS.bgSurface}; border:1px solid ${COLORS.border}; border-radius:8px; color:${COLORS.text}; padding:8px 12px; font-family:'DM Sans',sans-serif; font-size:13px; width:100%; transition:border .15s; outline:none; }
  input:focus, select:focus, textarea:focus { border-color:${COLORS.accent}; }
  select option { background:${COLORS.bgCard}; }
  label { font-size:12px; color:${COLORS.textMuted}; margin-bottom:4px; display:block; }
  .badge { display:inline-flex; align-items:center; padding:3px 8px; border-radius:20px; font-size:11px; font-weight:600; letter-spacing:.3px; }
  .badge-success { background:rgba(34,197,94,0.12); color:${COLORS.success}; }
  .badge-danger { background:rgba(239,68,68,0.12); color:${COLORS.danger}; }
  .badge-warning { background:rgba(245,158,11,0.12); color:${COLORS.warning}; }
  .badge-info { background:rgba(59,130,246,0.12); color:${COLORS.info}; }
  .nav-item { display:flex; align-items:center; gap:10px; padding:9px 14px; border-radius:8px; cursor:pointer; color:${COLORS.textMuted}; font-size:13px; font-weight:500; transition:all .15s; white-space:nowrap; }
  .nav-item:hover { background:${COLORS.bgSurface}; color:${COLORS.text}; }
  .nav-item.active { background:${COLORS.accentGlow}; color:${COLORS.accent}; border:1px solid rgba(232,160,32,0.2); }
  .stat-card { background:${COLORS.bgCard}; border:1px solid ${COLORS.border}; border-radius:12px; padding:18px 20px; transition:all .2s; }
  .stat-card:hover { border-color:${COLORS.borderHover}; transform:translateY(-2px); }
  .table-row { border-bottom:1px solid ${COLORS.border}; transition:background .12s; }
  .table-row:hover { background:${COLORS.bgSurface}; }
  .table-row:last-child { border-bottom:none; }
  .progress-bar { height:4px; background:${COLORS.bgSurface}; border-radius:2px; overflow:hidden; }
  .progress-fill { height:100%; border-radius:2px; transition:width .5s ease; }
  .checklist-item { display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid ${COLORS.border}; }
  .checklist-item:last-child { border-bottom:none; }
  .checkbox { width:18px; height:18px; border-radius:4px; border:2px solid ${COLORS.border}; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all .15s; flex-shrink:0; }
  .checkbox.checked { background:${COLORS.accent}; border-color:${COLORS.accent}; }
  .tab { padding:8px 16px; border-radius:8px; cursor:pointer; font-size:13px; font-weight:500; color:${COLORS.textMuted}; transition:all .15s; }
  .tab.active { background:${COLORS.bgSurface}; color:${COLORS.text}; }
  .tab:hover { color:${COLORS.text}; }
  .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.7); display:flex; align-items:center; justify-content:center; z-index:1000; padding:20px; backdrop-filter:blur(4px); }
  .modal { background:${COLORS.bgCard}; border:1px solid ${COLORS.border}; border-radius:16px; padding:28px; max-width:560px; width:100%; max-height:85vh; overflow-y:auto; }
  .ai-pulse { animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.6} }
  .shimmer { background: linear-gradient(90deg, ${COLORS.bgCard} 25%, ${COLORS.bgSurface} 50%, ${COLORS.bgCard} 75%); background-size:200% 100%; animation:shimmer 1.5s infinite; }
  @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
  .cal-day { background:${COLORS.bgCard}; border:1px solid ${COLORS.border}; border-radius:8px; min-height:90px; padding:6px; cursor:pointer; transition:all .12s; }
  .cal-day:hover { border-color:${COLORS.accent}; }
  .cal-day.today { border-color:rgba(232,160,32,0.4); }
  .cal-event { font-size:10px; padding:2px 5px; border-radius:4px; margin-bottom:2px; background:rgba(232,160,32,0.15); color:${COLORS.accent}; cursor:pointer; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  .fade-in { animation:fadeIn .25s ease forwards; }
`;

// ─── Demo Data ────────────────────────────────────────────────────────────────
const CUSTOMERS = [
  { id:1, name:"Marcus Webb", phone:"(914) 555-0182", email:"marcus.webb@email.com", make:"BMW", model:"M3", year:2022, color:"Black", plate:"MWB-2299", joinDate:"2023-03-15", totalSpent:4820, visits:14, lastVisit:"2025-05-20" },
  { id:2, name:"Sophia Chen", phone:"(914) 555-0247", email:"sophia.chen@email.com", make:"Tesla", model:"Model S", year:2023, color:"White", plate:"SLC-8871", joinDate:"2023-06-01", totalSpent:2340, visits:8, lastVisit:"2025-05-18" },
  { id:3, name:"Jordan Rivers", phone:"(914) 555-0391", email:"j.rivers@email.com", make:"Porsche", model:"Cayenne", year:2021, color:"Silver", plate:"JRP-4456", joinDate:"2022-11-20", totalSpent:7650, visits:22, lastVisit:"2025-05-22" },
  { id:4, name:"Priya Sharma", phone:"(914) 555-0508", email:"priya.s@email.com", make:"Mercedes", model:"GLE", year:2020, color:"Graphite", plate:"PSH-9903", joinDate:"2024-01-10", totalSpent:980, visits:4, lastVisit:"2025-04-30" },
  { id:5, name:"Tyler Brooks", phone:"(914) 555-0644", email:"t.brooks@email.com", make:"Ford", model:"F-150", year:2019, color:"Red", plate:"TBF-1122", joinDate:"2024-03-22", totalSpent:520, visits:2, lastVisit:"2025-03-15" },
  { id:6, name:"Natalie Park", phone:"(914) 555-0733", email:"n.park@email.com", make:"Audi", model:"A6", year:2022, color:"Midnight Blue", plate:"NPA-5567", joinDate:"2023-09-05", totalSpent:3100, visits:10, lastVisit:"2025-05-10" },
  { id:7, name:"Darius King", phone:"(914) 555-0821", email:"d.king@email.com", make:"Lexus", model:"GX", year:2023, color:"Pearl White", plate:"DKG-0044", joinDate:"2023-01-18", totalSpent:5900, visits:18, lastVisit:"2025-05-24" },
  { id:8, name:"Amanda Lee", phone:"(914) 555-0955", email:"a.lee@email.com", make:"Honda", model:"Pilot", year:2021, color:"Gray", plate:"ALH-7789", joinDate:"2024-07-01", totalSpent:660, visits:3, lastVisit:"2025-05-01" },
];

const SERVICES = [
  { id:"bronze", name:"Bronze", price:89, duration:60, color:"#CD7F32", tasks:["Wheels cleaned","Tires dressed","Exterior washed","Exterior dried","Vacuum completed","Windows cleaned"] },
  { id:"silver", name:"Silver", price:149, duration:90, color:"#C0C0C0", tasks:["Wheels cleaned","Tires dressed","Exterior washed","Exterior dried","Vacuum completed","Windows cleaned","Interior wipe-down","Door jamb cleaning","Cup holders cleaned","Dashboard dusted"] },
  { id:"gold", name:"Gold", price:249, duration:150, color:"#FFD700", tasks:["Wheels cleaned","Tires dressed","Exterior washed","Exterior dried","Vacuum completed","Windows cleaned","Interior wipe-down","Door jamb cleaning","Cup holders cleaned","Dashboard dusted","Clay bar treatment","Wax/sealant applied","Deep interior cleaning","Leather conditioned","Engine bay cleaned"] },
];

const EMPLOYEES = [
  { id:1, name:"Carlos M.", role:"Lead Detailer", avatar:"CM", jobs:47, revenue:8340, rating:4.9, avgTime:95 },
  { id:2, name:"Devon H.", role:"Detailer", avatar:"DH", jobs:38, revenue:6120, rating:4.7, avgTime:108 },
  { id:3, name:"Lisa T.", role:"Detailer", avatar:"LT", jobs:29, revenue:4890, rating:4.8, avgTime:102 },
  { id:4, name:"Ray P.", role:"Junior", avatar:"RP", jobs:15, revenue:2100, rating:4.5, avgTime:125 },
];

const TODAY = new Date();
const fmtDate = (d) => new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric"});
const fmtTime = (h,m) => `${h>12?h-12:h}:${m.toString().padStart(2,"0")} ${h>=12?"PM":"AM"}`;

const APPOINTMENTS = [
  { id:1, customerId:1, employee:1, service:"gold", date:new Date(TODAY.getFullYear(),TODAY.getMonth(),TODAY.getDate(),9,0), status:"scheduled" },
  { id:2, customerId:2, employee:2, service:"silver", date:new Date(TODAY.getFullYear(),TODAY.getMonth(),TODAY.getDate(),11,0), status:"in-progress" },
  { id:3, customerId:7, employee:1, service:"gold", date:new Date(TODAY.getFullYear(),TODAY.getMonth(),TODAY.getDate(),14,0), status:"scheduled" },
  { id:4, customerId:3, employee:3, service:"bronze", date:new Date(TODAY.getFullYear(),TODAY.getMonth(),TODAY.getDate()+1,10,0), status:"scheduled" },
  { id:5, customerId:4, employee:2, service:"silver", date:new Date(TODAY.getFullYear(),TODAY.getMonth(),TODAY.getDate()+2,13,0), status:"scheduled" },
  { id:6, customerId:6, employee:3, service:"gold", date:new Date(TODAY.getFullYear(),TODAY.getMonth(),TODAY.getDate()-1,9,0), status:"completed" },
];

const SERVICE_HISTORY = [
  { customerId:1, date:"2025-05-20", service:"gold", amount:249, notes:"Full detail, ceramic coating added" },
  { customerId:1, date:"2025-04-15", service:"gold", amount:249, notes:"Full interior detail" },
  { customerId:2, date:"2025-05-18", service:"silver", amount:149, notes:"Interior stain removal" },
  { customerId:7, date:"2025-05-24", service:"gold", amount:249, notes:"Pre-sale detail" },
  { customerId:3, date:"2025-05-01", service:"bronze", amount:89, notes:"Quick wash" },
];

const INVOICES = [
  { id:"INV-1041", customerId:1, date:"2025-05-20", services:["Gold Package","Ceramic Coating"], subtotal:349, tax:31.41, total:380.41, status:"paid" },
  { id:"INV-1040", customerId:2, date:"2025-05-18", services:["Silver Package"], subtotal:149, tax:13.41, total:162.41, status:"paid" },
  { id:"INV-1039", customerId:3, date:"2025-05-01", services:["Bronze Package"], subtotal:89, tax:8.01, total:97.01, status:"paid" },
  { id:"INV-1038", customerId:5, date:"2025-04-15", services:["Bronze Package"], subtotal:89, tax:8.01, total:97.01, status:"overdue" },
  { id:"INV-1037", customerId:4, date:"2025-05-10", services:["Silver Package","Pet Hair Removal"], subtotal:199, tax:17.91, total:216.91, status:"unpaid" },
];

const MONTHLY_DATA = [
  {m:"Jan",rev:4200,jobs:38},{m:"Feb",rev:3800,jobs:34},{m:"Mar",rev:5100,jobs:46},
  {m:"Apr",rev:6400,jobs:57},{m:"May",rev:7800,jobs:68},{m:"Jun",rev:0,jobs:0},
];

// ─── Components ────────────────────────────────────────────────────────────────
function Avatar({ name, size=32, color=COLORS.accent }) {
  const initials = name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase();
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:`rgba(232,160,32,0.15)`, border:`1px solid rgba(232,160,32,0.3)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*0.35, fontWeight:600, color:COLORS.accent, flexShrink:0 }}>
      {initials}
    </div>
  );
}

function StatCard({ label, value, sub, icon, accent }) {
  return (
    <div className="stat-card">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={{ fontSize:11, color:COLORS.textMuted, marginBottom:8, textTransform:"uppercase", letterSpacing:".5px" }}>{label}</div>
          <div className="syne" style={{ fontSize:26, fontWeight:700, color:accent||COLORS.text, lineHeight:1 }}>{value}</div>
          {sub && <div style={{ fontSize:12, color:COLORS.textMuted, marginTop:6 }}>{sub}</div>}
        </div>
        <div style={{ fontSize:20, color:COLORS.textDim }}>{icon}</div>
      </div>
    </div>
  );
}

// ─── PAGES ────────────────────────────────────────────────────────────────────
function Dashboard({ setPage }) {
  const todayAppts = APPOINTMENTS.filter(a => {
    const d = new Date(a.date);
    return d.toDateString() === TODAY.toDateString();
  });
  return (
    <div className="fade-in">
      <div style={{ marginBottom:28 }}>
        <div className="syne" style={{ fontSize:26, fontWeight:700 }}>Good morning 👋</div>
        <div style={{ color:COLORS.textMuted, fontSize:14, marginTop:4 }}>
          {TODAY.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})} · {todayAppts.length} jobs scheduled today
        </div>
      </div>

      {/* Revenue Metrics */}
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:11, color:COLORS.textDim, textTransform:"uppercase", letterSpacing:".8px", marginBottom:12 }}>Revenue</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:12 }}>
          <StatCard label="Today" value="$738" sub="+2 invoices" icon="💵" accent={COLORS.success} />
          <StatCard label="This Week" value="$4,190" sub="↑12% vs last" icon="📈" accent={COLORS.accent} />
          <StatCard label="This Month" value="$7,800" sub="68 details" icon="🗓" accent={COLORS.accent} />
          <StatCard label="This Year" value="$27,300" sub="↑24% YoY" icon="🏆" accent="#FFD700" />
        </div>
      </div>

      {/* Business Metrics */}
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:11, color:COLORS.textDim, textTransform:"uppercase", letterSpacing:".8px", marginBottom:12 }}>Business</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:12 }}>
          <StatCard label="Cars This Month" value="68" sub="vs 57 last" icon="🚗" />
          <StatCard label="Avg Ticket" value="$114" sub="+$8 vs last mo" icon="🎫" />
          <StatCard label="Jobs This Week" value="18" sub="↑3 vs last week" icon="⚡" accent={COLORS.accent} />
        </div>
      </div>

      {/* Today's Jobs */}
      <div style={{ marginBottom:24 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div style={{ fontSize:14, fontWeight:600 }}>Today's Schedule</div>
          <button className="btn btn-ghost" style={{fontSize:12}} onClick={()=>setPage("calendar")}>View Calendar →</button>
        </div>
        <div className="card" style={{ overflow:"hidden" }}>
          {todayAppts.length === 0 ? (
            <div style={{padding:30,textAlign:"center",color:COLORS.textMuted,fontSize:14}}>No jobs scheduled for today</div>
          ) : todayAppts.map(appt => {
            const cust = CUSTOMERS.find(c=>c.id===appt.customerId);
            const svc = SERVICES.find(s=>s.id===appt.service);
            const emp = EMPLOYEES.find(e=>e.id===appt.employee);
            const d = new Date(appt.date);
            return (
              <div key={appt.id} className="table-row" style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px" }}>
                <Avatar name={cust.name} size={36} />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:500, fontSize:13 }}>{cust.name}</div>
                  <div style={{ fontSize:12, color:COLORS.textMuted }}>{cust.year} {cust.make} {cust.model} · {cust.color}</div>
                </div>
                <div style={{ textAlign:"center" }}>
                  <div className="syne" style={{ fontSize:14, fontWeight:600 }}>{fmtTime(d.getHours(),d.getMinutes())}</div>
                  <div style={{ fontSize:11, color:COLORS.textMuted }}>{svc?.duration}min</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <span className={`badge badge-${svc?.id}`}>{svc?.name}</span>
                  <div style={{ fontSize:11, color:COLORS.textMuted, marginTop:3 }}>{emp?.name}</div>
                </div>
                <span className={`badge ${appt.status==="in-progress"?"badge-warning":appt.status==="completed"?"badge-success":"badge-info"}`}>
                  {appt.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Revenue Chart */}
      <RevenueChart />
    </div>
  );
}

function RevenueChart() {
  const max = Math.max(...MONTHLY_DATA.map(d=>d.rev),1);
  return (
    <div>
      <div style={{ fontSize:14, fontWeight:600, marginBottom:14 }}>Revenue Trend</div>
      <div className="card" style={{ padding:"20px 24px" }}>
        <div style={{ display:"flex", alignItems:"flex-end", gap:10, height:120 }}>
          {MONTHLY_DATA.map((d,i) => (
            <div key={d.m} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
              <div style={{ fontSize:10, color:COLORS.textMuted }}>{d.rev>0?`$${(d.rev/1000).toFixed(1)}k`:""}</div>
              <div style={{ width:"100%", height:`${(d.rev/max)*90}px`, background: i===4?COLORS.accent:`rgba(232,160,32,0.25)`, borderRadius:"4px 4px 0 0", transition:"height .5s", minHeight: d.rev>0?4:0 }} />
              <div style={{ fontSize:11, color:d.rev>0?COLORS.textMuted:COLORS.textDim }}>{d.m}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Customers({ onViewCustomer }) {
  const [search, setSearch] = useState("");
  const filtered = CUSTOMERS.filter(c =>
    (c.name+c.email+c.make+c.model).toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <div className="syne" style={{ fontSize:20, fontWeight:700 }}>Customers</div>
          <div style={{ fontSize:13, color:COLORS.textMuted }}>{CUSTOMERS.length} total customers</div>
        </div>
        <button className="btn btn-primary">+ Add Customer</button>
      </div>
      <div style={{ display:"flex", gap:10, marginBottom:16 }}>
        <input placeholder="Search customers..." value={search} onChange={e=>setSearch(e.target.value)} style={{ flex:1 }} />
      </div>
      <div className="card" style={{ overflow:"hidden" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr auto", padding:"10px 16px", borderBottom:`1px solid ${COLORS.border}`, fontSize:11, color:COLORS.textDim, textTransform:"uppercase", letterSpacing:".5px" }}>
          <span>Customer</span><span>Vehicle</span><span>Spent</span>
        </div>
        {filtered.map(c => (
          <div key={c.id} className="table-row" style={{ display:"grid", gridTemplateColumns:"1fr 1fr auto", alignItems:"center", padding:"12px 16px", cursor:"pointer" }} onClick={()=>onViewCustomer(c)}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <Avatar name={c.name} size={34} />
              <div>
                <div style={{ fontWeight:500, fontSize:13 }}>{c.name}</div>
                <div style={{ fontSize:12, color:COLORS.textMuted }}>{c.email}</div>
              </div>
            </div>
            <div>
              <div style={{ fontSize:13 }}>{c.year} {c.make} {c.model}</div>
              <div style={{ fontSize:12, color:COLORS.textMuted }}>{c.color} · {c.plate}</div>
            </div>
            <div className="syne" style={{ fontWeight:600, color:COLORS.accent, fontSize:14 }}>${c.totalSpent.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CustomerProfile({ customer, onBack }) {
  const history = SERVICE_HISTORY.filter(h=>h.customerId===customer.id);
  const svc = SERVICES.find(s=>s.id==="gold");
  return (
    <div className="fade-in">
      <button className="btn btn-ghost" style={{ marginBottom:20 }} onClick={onBack}>← Back to Customers</button>
      <div style={{ display:"grid", gridTemplateColumns:"300px 1fr", gap:20, alignItems:"start" }}>
        <div>
          <div className="card" style={{ padding:24, textAlign:"center" }}>
            <Avatar name={customer.name} size={64} />
            <div className="syne" style={{ fontSize:18, fontWeight:700, marginTop:12 }}>{customer.name}</div>
            <div style={{ color:COLORS.textMuted, fontSize:13, marginTop:4 }}>{customer.email}</div>
            <div style={{ marginTop:16, display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              <div style={{ textAlign:"center", padding:"10px 8px", background:COLORS.bgSurface, borderRadius:8 }}>
                <div className="syne" style={{ fontSize:18, fontWeight:700, color:COLORS.accent }}>{customer.visits}</div>
                <div style={{ fontSize:11, color:COLORS.textMuted }}>Visits</div>
              </div>
              <div style={{ textAlign:"center", padding:"10px 8px", background:COLORS.bgSurface, borderRadius:8 }}>
                <div className="syne" style={{ fontSize:18, fontWeight:700, color:COLORS.success }}>${customer.totalSpent.toLocaleString()}</div>
                <div style={{ fontSize:11, color:COLORS.textMuted }}>Total</div>
              </div>
            </div>
          </div>
          <div className="card" style={{ padding:20, marginTop:12 }}>
            <div style={{ fontSize:13, fontWeight:600, marginBottom:12 }}>Vehicle</div>
            {[["Year", customer.year],["Make", customer.make],["Model", customer.model],["Color", customer.color],["Plate", customer.plate]].map(([l,v])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"6px 0", borderBottom:`1px solid ${COLORS.border}`, fontSize:13 }}>
                <span style={{ color:COLORS.textMuted }}>{l}</span><span>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="card" style={{ padding:20, marginBottom:16 }}>
            <div style={{ fontSize:13, fontWeight:600, marginBottom:14 }}>Contact Information</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {[["Phone", customer.phone],["Email", customer.email],["Customer Since", fmtDate(customer.joinDate)],["Last Visit", fmtDate(customer.lastVisit)]].map(([l,v])=>(
                <div key={l}>
                  <label>{l}</label>
                  <div style={{ fontSize:13, color:COLORS.text, padding:"8px 0" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontSize:13, fontWeight:600, marginBottom:14 }}>Service History</div>
            {history.length===0 ? (
              <div style={{ color:COLORS.textMuted, fontSize:13, padding:"20px 0", textAlign:"center" }}>No service history</div>
            ) : history.map((h,i) => {
              const s = SERVICES.find(sv=>sv.id===h.service);
              return (
                <div key={i} className="table-row" style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0" }}>
                  <div>
                    <div style={{ fontSize:13, fontWeight:500 }}>{s?.name} Package</div>
                    <div style={{ fontSize:12, color:COLORS.textMuted }}>{fmtDate(h.date)} · {h.notes}</div>
                  </div>
                  <div className="syne" style={{ fontWeight:600, color:COLORS.accent }}>${h.amount}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarView() {
  const [view, setView] = useState("week");
  const [currentDate, setCurrentDate] = useState(new Date());
  const startOfWeek = new Date(currentDate);
  startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());

  const weekDays = Array.from({length:7},(_,i)=>{
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate()+i);
    return d;
  });

  const getAppts = (date) => APPOINTMENTS.filter(a=>{
    const d = new Date(a.date);
    return d.toDateString()===date.toDateString();
  });

  const hours = [8,9,10,11,12,13,14,15,16,17,18];

  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <div className="syne" style={{ fontSize:20, fontWeight:700 }}>Calendar</div>
          <div style={{ fontSize:13, color:COLORS.textMuted }}>{currentDate.toLocaleDateString("en-US",{month:"long",year:"numeric"})}</div>
        </div>
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          <div style={{ display:"flex", background:COLORS.bgSurface, borderRadius:8, padding:2, gap:1 }}>
            {["day","week","month"].map(v=>(
              <span key={v} className={`tab ${view===v?"active":""}`} style={{ fontSize:12 }} onClick={()=>setView(v)}>{v.charAt(0).toUpperCase()+v.slice(1)}</span>
            ))}
          </div>
          <button className="btn btn-ghost" onClick={()=>setCurrentDate(new Date(currentDate.setDate(currentDate.getDate()-7)))}>←</button>
          <button className="btn btn-ghost" onClick={()=>setCurrentDate(new Date())}>Today</button>
          <button className="btn btn-ghost" onClick={()=>setCurrentDate(new Date(currentDate.setDate(currentDate.getDate()+7)))}>→</button>
          <button className="btn btn-primary">+ New Job</button>
        </div>
      </div>

      {view==="week" && (
        <div className="card" style={{ overflow:"hidden" }}>
          <div style={{ display:"grid", gridTemplateColumns:"50px repeat(7,1fr)", borderBottom:`1px solid ${COLORS.border}` }}>
            <div />
            {weekDays.map((d,i)=>(
              <div key={i} style={{ padding:"12px 8px", textAlign:"center", borderLeft:`1px solid ${COLORS.border}` }}>
                <div style={{ fontSize:11, color:COLORS.textMuted, textTransform:"uppercase" }}>{d.toLocaleDateString("en-US",{weekday:"short"})}</div>
                <div className={`syne`} style={{ fontSize:18, fontWeight:700, color:d.toDateString()===TODAY.toDateString()?COLORS.accent:COLORS.text, marginTop:2 }}>{d.getDate()}</div>
              </div>
            ))}
          </div>
          <div style={{ overflowY:"auto", maxHeight:500 }}>
            {hours.map(h=>(
              <div key={h} style={{ display:"grid", gridTemplateColumns:"50px repeat(7,1fr)", borderBottom:`1px solid ${COLORS.border}`, minHeight:60 }}>
                <div style={{ padding:"8px 6px", fontSize:11, color:COLORS.textDim, textAlign:"right" }}>{fmtTime(h,0)}</div>
                {weekDays.map((d,i)=>{
                  const appts = getAppts(d).filter(a=>new Date(a.date).getHours()===h);
                  return (
                    <div key={i} style={{ borderLeft:`1px solid ${COLORS.border}`, padding:3, position:"relative" }}>
                      {appts.map(a=>{
                        const cust = CUSTOMERS.find(c=>c.id===a.customerId);
                        const svc = SERVICES.find(s=>s.id===a.service);
                        return (
                          <div key={a.id} style={{ background:a.status==="in-progress"?"rgba(245,158,11,0.15)":"rgba(232,160,32,0.12)", border:`1px solid ${a.status==="in-progress"?"rgba(245,158,11,0.3)":"rgba(232,160,32,0.2)"}`, borderRadius:6, padding:"4px 6px", fontSize:10, cursor:"pointer" }}>
                            <div style={{ fontWeight:600, color:a.status==="in-progress"?COLORS.warning:COLORS.accent, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{cust?.name}</div>
                            <div style={{ color:COLORS.textMuted }}>{svc?.name}</div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {view==="month" && <MonthView />}
      {view==="day" && <DayView date={currentDate} />}
    </div>
  );
}

function MonthView() {
  const year = TODAY.getFullYear(), month = TODAY.getMonth();
  const firstDay = new Date(year,month,1).getDay();
  const daysInMonth = new Date(year,month+1,0).getDate();
  const cells = Array.from({length:firstDay+daysInMonth},(_,i)=>i<firstDay?null:i-firstDay+1);
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4, marginBottom:4 }}>
        {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=>(
          <div key={d} style={{ textAlign:"center", fontSize:11, color:COLORS.textDim, padding:"6px 0" }}>{d}</div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4 }}>
        {cells.map((day,i)=>{
          if(!day) return <div key={i} />;
          const d = new Date(year,month,day);
          const appts = APPOINTMENTS.filter(a=>new Date(a.date).toDateString()===d.toDateString());
          const isToday = d.toDateString()===TODAY.toDateString();
          return (
            <div key={i} className="cal-day" style={{ borderColor:isToday?"rgba(232,160,32,0.4)":undefined }}>
              <div style={{ fontSize:12, fontWeight:isToday?700:400, color:isToday?COLORS.accent:COLORS.textMuted, marginBottom:4 }}>{day}</div>
              {appts.slice(0,2).map(a=>{
                const cust = CUSTOMERS.find(c=>c.id===a.customerId);
                return <div key={a.id} className="cal-event">{cust?.name.split(" ")[0]}</div>;
              })}
              {appts.length>2 && <div style={{ fontSize:10, color:COLORS.textDim }}>+{appts.length-2} more</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DayView({ date }) {
  const appts = APPOINTMENTS.filter(a=>new Date(a.date).toDateString()===date.toDateString());
  return (
    <div className="card" style={{ padding:20 }}>
      <div style={{ fontSize:14, fontWeight:600, marginBottom:16 }}>{date.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})}</div>
      {appts.length===0 ? (
        <div style={{ textAlign:"center", color:COLORS.textMuted, padding:"40px 0" }}>No appointments scheduled</div>
      ) : appts.map(a=>{
        const cust = CUSTOMERS.find(c=>c.id===a.customerId);
        const svc = SERVICES.find(s=>s.id===a.service);
        const emp = EMPLOYEES.find(e=>e.id===a.employee);
        const d = new Date(a.date);
        return (
          <div key={a.id} style={{ display:"flex", gap:16, padding:"14px 0", borderBottom:`1px solid ${COLORS.border}` }}>
            <div className="syne" style={{ width:60, fontSize:13, fontWeight:600, color:COLORS.accent, paddingTop:2 }}>{fmtTime(d.getHours(),d.getMinutes())}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:500 }}>{cust?.name} · {cust?.year} {cust?.make}</div>
              <div style={{ fontSize:12, color:COLORS.textMuted, marginTop:3 }}>{svc?.name} · {svc?.duration}min · {emp?.name}</div>
            </div>
            <span className={`badge badge-${a.status==="in-progress"?"warning":a.status==="completed"?"success":"info"}`}>{a.status}</span>
          </div>
        );
      })}
    </div>
  );
}

function ServicesPage() {
  const [selected, setSelected] = useState(null);
  const [checks, setChecks] = useState({});
  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <div className="syne" style={{ fontSize:20, fontWeight:700 }}>Service Packages</div>
          <div style={{ fontSize:13, color:COLORS.textMuted }}>Manage packages and checklists</div>
        </div>
        <button className="btn btn-primary">+ Create Package</button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:24 }}>
        {SERVICES.map(s=>(
          <div key={s.id} className="card" style={{ padding:20, cursor:"pointer", borderColor:selected?.id===s.id?"rgba(232,160,32,0.4)":undefined, background:selected?.id===s.id?COLORS.accentGlow:undefined }} onClick={()=>setSelected(selected?.id===s.id?null:s)}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
              <div>
                <span className={`badge badge-${s.id}`} style={{ marginBottom:8, display:"inline-block" }}>{s.name}</span>
                <div className="syne" style={{ fontSize:24, fontWeight:700 }}>${s.price}</div>
              </div>
              <div style={{ fontSize:12, color:COLORS.textMuted, textAlign:"right" }}>
                <div>{s.duration} min</div>
                <div>{s.tasks.length} tasks</div>
              </div>
            </div>
            <div>
              {s.tasks.slice(0,4).map((t,i)=>(
                <div key={i} style={{ display:"flex", alignItems:"center", gap:6, padding:"3px 0", fontSize:12, color:COLORS.textMuted }}>
                  <div style={{ width:4, height:4, borderRadius:"50%", background:s.color, flexShrink:0 }} />{t}
                </div>
              ))}
              {s.tasks.length>4 && <div style={{ fontSize:12, color:COLORS.textDim, marginTop:4 }}>+{s.tasks.length-4} more tasks</div>}
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="card" style={{ padding:24 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
            <div>
              <div style={{ fontSize:14, fontWeight:600 }}>{selected.name} Package Checklist</div>
              <div style={{ fontSize:12, color:COLORS.textMuted, marginTop:2 }}>Employee checklist · {selected.tasks.filter((_,i)=>checks[`${selected.id}-${i}`]).length}/{selected.tasks.length} completed</div>
            </div>
            <div className="progress-bar" style={{ width:120 }}>
              <div className="progress-fill" style={{ width:`${(selected.tasks.filter((_,i)=>checks[`${selected.id}-${i}`]).length/selected.tasks.length)*100}%`, background:COLORS.accent }} />
            </div>
          </div>
          {selected.tasks.map((task,i)=>{
            const key=`${selected.id}-${i}`;
            const done=checks[key];
            return (
              <div key={i} className="checklist-item">
                <div className={`checkbox ${done?"checked":""}`} onClick={()=>setChecks(p=>({...p,[key]:!p[key]}))}>
                  {done && <svg width="10" height="8" viewBox="0 0 10 8"><path d="M1 4l3 3 5-6" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>}
                </div>
                <span style={{ fontSize:13, color:done?COLORS.textDim:COLORS.text, textDecoration:done?"line-through":"none" }}>{task}</span>
              </div>
            );
          })}
          <div style={{ marginTop:16, display:"flex", gap:10 }}>
            <button className="btn btn-ghost" onClick={()=>setChecks({})}>Reset</button>
            <button className="btn btn-primary" style={{ opacity:selected.tasks.filter((_,i)=>checks[`${selected.id}-${i}`]).length===selected.tasks.length?1:0.5 }}>
              Mark Job Complete ✓
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Photos() {
  const [job, setJob] = useState(APPOINTMENTS.find(a=>a.status==="completed")||APPOINTMENTS[0]);
  const cust = CUSTOMERS.find(c=>c.id===job?.customerId);
  const svc = SERVICES.find(s=>s.id===job?.service);

  const colors = ["#1a1a2e","#16213e","#0f3460","#533483","#2d6a4f","#1b4332","#3d405b","#4a4e69"];
  const makePhoto = (seed, label) => {
    const bg = colors[seed%colors.length];
    const bg2 = colors[(seed+3)%colors.length];
    return { bg, bg2, label };
  };
  const before = [makePhoto(0,"front"),makePhoto(1,"rear"),makePhoto(2,"interior")];
  const after = [makePhoto(4,"front"),makePhoto(5,"rear"),makePhoto(6,"interior")];

  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <div className="syne" style={{ fontSize:20, fontWeight:700 }}>Before & After Photos</div>
          <div style={{ fontSize:13, color:COLORS.textMuted }}>Job documentation system</div>
        </div>
        <button className="btn btn-primary">+ Upload Photos</button>
      </div>

      <div className="card" style={{ padding:20, marginBottom:20 }}>
        <div style={{ display:"flex", gap:16, alignItems:"center" }}>
          <Avatar name={cust?.name||""} size={44} />
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:600 }}>{cust?.name} — {cust?.year} {cust?.make} {cust?.model}</div>
            <div style={{ fontSize:13, color:COLORS.textMuted, marginTop:2 }}>{svc?.name} Package · {fmtDate(job?.date)}</div>
          </div>
          <span className="badge badge-success">Completed</span>
          <button className="btn btn-ghost" style={{ fontSize:12 }}>Export Report</button>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <div>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:12, display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ background:"rgba(239,68,68,0.15)", color:COLORS.danger, padding:"2px 8px", borderRadius:20, fontSize:11 }}>BEFORE</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {before.map((p,i)=>(
              <div key={i} style={{ borderRadius:10, overflow:"hidden", border:`1px solid ${COLORS.border}`, aspectRatio:"4/3", background:`linear-gradient(135deg, ${p.bg}, ${p.bg2})`, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:28 }}>🚗</div>
                  <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:4, textTransform:"uppercase" }}>{p.label}</div>
                </div>
                {i===2 && <div style={{ position:"absolute", inset:0, background:`linear-gradient(135deg, ${before[2].bg}, ${before[2].bg2})`, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center" }}><div style={{ textAlign:"center" }}><div style={{ fontSize:28 }}>🛋</div><div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:4, textTransform:"uppercase" }}>interior</div></div></div>}
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:12, display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ background:"rgba(34,197,94,0.15)", color:COLORS.success, padding:"2px 8px", borderRadius:20, fontSize:11 }}>AFTER</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {after.map((p,i)=>(
              <div key={i} style={{ borderRadius:10, overflow:"hidden", border:`1px solid ${COLORS.border}`, aspectRatio:"4/3", background:`linear-gradient(135deg, ${p.bg}, ${p.bg2})`, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:28 }}>{i===2?"✨":"🌟"}</div>
                  <div style={{ fontSize:10, color:"rgba(255,255,255,0.5)", marginTop:4, textTransform:"uppercase" }}>{p.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}



function Invoices() {
  const [filter, setFilter] = useState("all");
  const filtered = filter==="all"?INVOICES:INVOICES.filter(i=>i.status===filter);
  const totals = { paid: INVOICES.filter(i=>i.status==="paid").reduce((s,i)=>s+i.total,0), unpaid: INVOICES.filter(i=>i.status==="unpaid").reduce((s,i)=>s+i.total,0), overdue: INVOICES.filter(i=>i.status==="overdue").reduce((s,i)=>s+i.total,0) };
  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <div className="syne" style={{ fontSize:20, fontWeight:700 }}>Invoices</div>
          <div style={{ fontSize:13, color:COLORS.textMuted }}>{INVOICES.length} invoices</div>
        </div>
        <button className="btn btn-primary">+ New Invoice</button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:20 }}>
        {[["Paid","paid",COLORS.success],["Unpaid","unpaid",COLORS.warning],["Overdue","overdue",COLORS.danger]].map(([l,k,c])=>(
          <div key={k} className="stat-card" style={{ cursor:"pointer", borderColor:filter===k?c+"44":undefined }} onClick={()=>setFilter(filter===k?"all":k)}>
            <div style={{ fontSize:11, color:COLORS.textMuted, textTransform:"uppercase", letterSpacing:".5px", marginBottom:6 }}>{l}</div>
            <div className="syne" style={{ fontSize:22, fontWeight:700, color:c }}>${totals[k].toFixed(0)}</div>
            <div style={{ fontSize:12, color:COLORS.textDim, marginTop:4 }}>{INVOICES.filter(i=>i.status===k).length} invoices</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ overflow:"hidden" }}>
        {filtered.map(inv=>{
          const cust = CUSTOMERS.find(c=>c.id===inv.customerId);
          return (
            <div key={inv.id} className="table-row" style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px" }}>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                  <span className="syne" style={{ fontSize:13, fontWeight:600, color:COLORS.accent }}>{inv.id}</span>
                  <span style={{ fontSize:12, color:COLORS.textMuted }}>{fmtDate(inv.date)}</span>
                </div>
                <div style={{ fontSize:13, marginTop:3 }}>{cust?.name} · {inv.services.join(", ")}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div className="syne" style={{ fontSize:15, fontWeight:700 }}>${inv.total.toFixed(2)}</div>
                <div style={{ fontSize:11, color:COLORS.textMuted }}>incl. ${inv.tax.toFixed(2)} tax</div>
              </div>
              <span className={`badge badge-${inv.status==="paid"?"success":inv.status==="overdue"?"danger":"warning"}`}>{inv.status}</span>
              <button className="btn btn-ghost" style={{ fontSize:11 }}>View</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Employees() {
  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <div className="syne" style={{ fontSize:20, fontWeight:700 }}>Team</div>
          <div style={{ fontSize:13, color:COLORS.textMuted }}>{EMPLOYEES.length} employees</div>
        </div>
        <button className="btn btn-primary">+ Add Employee</button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16, marginBottom:24 }}>
        {EMPLOYEES.sort((a,b)=>b.revenue-a.revenue).map((emp,i)=>(
          <div key={emp.id} className="card" style={{ padding:20 }}>
            <div style={{ display:"flex", gap:14, alignItems:"flex-start", marginBottom:16 }}>
              <div style={{ position:"relative" }}>
                <Avatar name={emp.name} size={44} />
                {i===0 && <div style={{ position:"absolute", top:-4, right:-4, fontSize:12 }}>🏆</div>}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:14 }}>{emp.name}</div>
                <div style={{ fontSize:12, color:COLORS.textMuted }}>{emp.role}</div>
                <div style={{ display:"flex", gap:4, marginTop:6 }}>
                  {"★★★★★".split("").map((s,j)=>(
                    <span key={j} style={{ fontSize:11, color:j<Math.floor(emp.rating)?"#FFD700":COLORS.textDim }}>{s}</span>
                  ))}
                  <span style={{ fontSize:11, color:COLORS.textMuted, marginLeft:2 }}>{emp.rating}</span>
                </div>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
              {[["Jobs",emp.jobs],["Revenue","$"+emp.revenue.toLocaleString()],["Avg Time",emp.avgTime+"m"]].map(([l,v])=>(
                <div key={l} style={{ textAlign:"center", background:COLORS.bgSurface, borderRadius:8, padding:"10px 6px" }}>
                  <div className="syne" style={{ fontSize:15, fontWeight:700, color:COLORS.accent }}>{v}</div>
                  <div style={{ fontSize:10, color:COLORS.textDim, marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Analytics() {
  const packages = SERVICES.map(s=>({ name:s.name, count:[18,24,12][SERVICES.indexOf(s)], revenue:[18*s.price,24*s.price,12*s.price][SERVICES.indexOf(s)] }));
  const maxCount = Math.max(...packages.map(p=>p.count));
  return (
    <div className="fade-in">
      <div style={{ marginBottom:20 }}>
        <div className="syne" style={{ fontSize:20, fontWeight:700 }}>Analytics</div>
        <div style={{ fontSize:13, color:COLORS.textMuted }}>Business performance insights</div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:14 }}>Monthly Revenue</div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:100 }}>
            {MONTHLY_DATA.map((d,i)=>{
              const h = MONTHLY_DATA.reduce((m,x)=>Math.max(m,x.rev),0);
              return (
                <div key={d.m} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                  <div style={{ width:"100%", height:`${(d.rev/h)*80}px`, background:i===4?COLORS.accent:"rgba(232,160,32,0.25)", borderRadius:"4px 4px 0 0", minHeight:d.rev>0?3:0 }} />
                  <div style={{ fontSize:10, color:COLORS.textDim }}>{d.m}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card" style={{ padding:20 }}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:14 }}>Package Popularity</div>
          {packages.map(p=>(
            <div key={p.name} style={{ marginBottom:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}>
                <span style={{ color:COLORS.textMuted }}>{p.name}</span>
                <span style={{ color:COLORS.text }}>{p.count} jobs · ${p.revenue.toLocaleString()}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width:`${(p.count/maxCount)*100}%`, background: p.name==="Bronze"?"#CD7F32":p.name==="Silver"?"#C0C0C0":"#FFD700" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16, marginBottom:20 }}>
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:14 }}>Customer Retention</div>
          <div style={{ textAlign:"center", padding:"10px 0" }}>
            <div className="syne" style={{ fontSize:42, fontWeight:800, color:COLORS.success }}>74%</div>
            <div style={{ fontSize:12, color:COLORS.textMuted, marginTop:4 }}>returning customers</div>
            <div style={{ fontSize:11, color:COLORS.textDim, marginTop:8 }}>Industry avg: 52%</div>
          </div>
        </div>
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:14 }}>Top Employee</div>
          <div style={{ textAlign:"center", padding:"10px 0" }}>
            <Avatar name="Carlos M." size={44} />
            <div style={{ fontWeight:600, marginTop:10 }}>Carlos M.</div>
            <div style={{ fontSize:12, color:COLORS.textMuted, marginTop:4 }}>$8,340 revenue · 47 jobs</div>
            <div style={{ fontSize:11, color:"#FFD700", marginTop:4 }}>⭐ 4.9 rating</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AIAssistant() {
  const [vehicle, setVehicle] = useState("sedan");
  const [dirt, setDirt] = useState(2);
  const [petHair, setPetHair] = useState(false);
  const [stains, setStains] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [upsells, setUpsells] = useState([
    { name:"Engine Bay Cleaning", price:49, icon:"🔧", reason:"Popular add-on, increases revenue 30%" },
    { name:"Ceramic Spray Coating", price:99, icon:"✨", reason:"Perfect for this vehicle's condition" },
    { name:"Headlight Restoration", price:69, icon:"💡", reason:"Adds visible value, easy upsell" },
    { name:"Odor Removal Treatment", price:79, icon:"🌿", reason:"High margin, low effort" },
    { name:"Pet Hair Removal", price:59, icon:"🐾", reason:"Selected pet hair issue" },
  ]);

  const getPricing = async () => {
    setLoading(true);
    setResult(null);
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:400,
          messages:[{
            role:"user",
            content:`You are a car detailing pricing AI. Based on the following, suggest a price and labor time:
Vehicle: ${vehicle}
Dirt level: ${dirt}/5
Pet hair: ${petHair?"yes":"no"}
Interior stains: ${stains?"yes":"no"}
Respond ONLY as JSON: {"basePackage":"Bronze|Silver|Gold","suggestedPrice":NUMBER,"laborMinutes":NUMBER,"reasoning":"1 sentence"}`
          }]
        })
      });
      const data = await resp.json();
      const text = data.content?.map(c=>c.text||"").join("");
      const clean = text.replace(/```json|```/g,"").trim();
      setResult(JSON.parse(clean));
    } catch(e) {
      setResult({ basePackage:"Gold", suggestedPrice:249, laborMinutes:150, reasoning:"Default recommendation based on inputs." });
    }
    setLoading(false);
  };

  return (
    <div className="fade-in">
      <div style={{ marginBottom:20 }}>
        <div className="syne" style={{ fontSize:20, fontWeight:700 }}>AI Assistant</div>
        <div style={{ fontSize:13, color:COLORS.textMuted }}>Pricing recommendations & upsell engine</div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <div>
          <div className="card" style={{ padding:22, marginBottom:16 }}>
            <div style={{ fontSize:14, fontWeight:600, marginBottom:16, display:"flex", alignItems:"center", gap:8 }}>
              <span>🤖</span> AI Pricing Assistant
              <span style={{ fontSize:10, background:"rgba(59,130,246,0.15)", color:COLORS.info, padding:"2px 6px", borderRadius:20 }}>Powered by Claude</span>
            </div>
            <div style={{ marginBottom:14 }}>
              <label>Vehicle Type</label>
              <select value={vehicle} onChange={e=>setVehicle(e.target.value)}>
                <option value="sedan">Sedan</option>
                <option value="suv">SUV / Crossover</option>
                <option value="truck">Pickup Truck</option>
                <option value="luxury">Luxury/Exotic</option>
                <option value="minivan">Minivan</option>
              </select>
            </div>
            <div style={{ marginBottom:14 }}>
              <label>Dirt Level: {dirt}/5</label>
              <input type="range" min={1} max={5} value={dirt} onChange={e=>setDirt(Number(e.target.value))} style={{ width:"100%", marginTop:6 }} />
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:COLORS.textDim, marginTop:4 }}>
                <span>Light</span><span>Very Dirty</span>
              </div>
            </div>
            <div style={{ display:"flex", gap:12, marginBottom:16 }}>
              <label style={{ display:"flex", gap:8, alignItems:"center", cursor:"pointer", fontSize:13, color:COLORS.text, margin:0 }}>
                <input type="checkbox" checked={petHair} onChange={e=>setPetHair(e.target.checked)} style={{ width:"auto", accentColor:COLORS.accent }} />
                Pet Hair
              </label>
              <label style={{ display:"flex", gap:8, alignItems:"center", cursor:"pointer", fontSize:13, color:COLORS.text, margin:0 }}>
                <input type="checkbox" checked={stains} onChange={e=>setStains(e.target.checked)} style={{ width:"auto", accentColor:COLORS.accent }} />
                Interior Stains
              </label>
            </div>
            <button className="btn btn-primary" style={{ width:"100%" }} onClick={getPricing} disabled={loading}>
              {loading ? <span className="ai-pulse">Analyzing...</span> : "Get AI Recommendation"}
            </button>
          </div>

          {result && (
            <div className="card fade-in" style={{ padding:20, borderColor:"rgba(232,160,32,0.3)" }}>
              <div style={{ fontSize:13, fontWeight:600, marginBottom:14, color:COLORS.accent }}>AI Recommendation</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
                <div style={{ background:COLORS.bgSurface, borderRadius:8, padding:14, textAlign:"center" }}>
                  <div style={{ fontSize:11, color:COLORS.textMuted, marginBottom:4 }}>Package</div>
                  <span className={`badge badge-${result.basePackage?.toLowerCase()}`}>{result.basePackage}</span>
                </div>
                <div style={{ background:COLORS.bgSurface, borderRadius:8, padding:14, textAlign:"center" }}>
                  <div style={{ fontSize:11, color:COLORS.textMuted, marginBottom:4 }}>Suggested Price</div>
                  <div className="syne" style={{ fontSize:20, fontWeight:700, color:COLORS.success }}>${result.suggestedPrice}</div>
                </div>
                <div style={{ background:COLORS.bgSurface, borderRadius:8, padding:14, textAlign:"center" }}>
                  <div style={{ fontSize:11, color:COLORS.textMuted, marginBottom:4 }}>Labor Time</div>
                  <div className="syne" style={{ fontSize:20, fontWeight:700 }}>{result.laborMinutes}m</div>
                </div>
                <div style={{ background:COLORS.bgSurface, borderRadius:8, padding:14, textAlign:"center" }}>
                  <div style={{ fontSize:11, color:COLORS.textMuted, marginBottom:4 }}>$/hour</div>
                  <div className="syne" style={{ fontSize:20, fontWeight:700, color:COLORS.accent }}>${Math.round(result.suggestedPrice/(result.laborMinutes/60))}</div>
                </div>
              </div>
              <div style={{ fontSize:12, color:COLORS.textMuted, background:COLORS.bgSurface, padding:"10px 12px", borderRadius:8, borderLeft:`3px solid ${COLORS.accent}` }}>
                💡 {result.reasoning}
              </div>
            </div>
          )}
        </div>

        <div className="card" style={{ padding:22 }}>
          <div style={{ fontSize:14, fontWeight:600, marginBottom:4 }}>🎯 Upsell Opportunities</div>
          <div style={{ fontSize:12, color:COLORS.textMuted, marginBottom:16 }}>Add-ons to suggest at checkout</div>
          {upsells.map((u,i)=>(
            <div key={i} className="table-row" style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 0" }}>
              <div style={{ fontSize:22, width:32 }}>{u.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:500 }}>{u.name}</div>
                <div style={{ fontSize:11, color:COLORS.textMuted, marginTop:2 }}>{u.reason}</div>
              </div>
              <div>
                <div className="syne" style={{ fontSize:14, fontWeight:700, color:COLORS.accent, textAlign:"right" }}>+${u.price}</div>
                <div style={{ fontSize:10, color:COLORS.textDim, textAlign:"right", marginTop:2 }}>add-on</div>
              </div>
            </div>
          ))}
          <div style={{ marginTop:16, paddingTop:14, borderTop:`1px solid ${COLORS.border}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
              <span style={{ color:COLORS.textMuted }}>If all accepted:</span>
              <span className="syne" style={{ fontWeight:700, color:COLORS.success }}>+${upsells.reduce((s,u)=>s+u.price,0)} additional</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", date:"", time:"", name:"", email:"", phone:"", make:"", model:"", year:"", notes:"" });
  const upd = (k,v) => setForm(p=>({...p,[k]:v}));
  return (
    <div className="fade-in">
      <div style={{ marginBottom:20 }}>
        <div className="syne" style={{ fontSize:20, fontWeight:700 }}>Customer Booking Page</div>
        <div style={{ fontSize:13, color:COLORS.textMuted }}>Public booking portal preview</div>
      </div>
      <div style={{ background:"linear-gradient(135deg, #0a0c0f, #12151a)", border:`1px solid ${COLORS.border}`, borderRadius:16, overflow:"hidden" }}>
        <div style={{ background:`linear-gradient(135deg, rgba(232,160,32,0.12), rgba(0,0,0,0))`, padding:"32px 32px 24px", borderBottom:`1px solid ${COLORS.border}` }}>
          <div className="syne" style={{ fontSize:28, fontWeight:800 }}>Book Your Detail</div>
          <div style={{ fontSize:14, color:COLORS.textMuted, marginTop:6 }}>Professional detailing · White Plains, NY</div>
          <div style={{ display:"flex", gap:8, marginTop:16 }}>
            {[1,2,3].map(n=>(
              <div key={n} style={{ display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:28, height:28, borderRadius:"50%", background:n<=step?COLORS.accent:"rgba(255,255,255,0.1)", color:n<=step?"#000":COLORS.textDim, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700 }}>{n}</div>
                <span style={{ fontSize:12, color:n<=step?COLORS.text:COLORS.textDim }}>{["Service","Schedule","Details"][n-1]}</span>
                {n<3 && <span style={{ color:COLORS.textDim, fontSize:12 }}>→</span>}
              </div>
            ))}
          </div>
        </div>
        <div style={{ padding:32 }}>
          {step===1 && (
            <div className="fade-in">
              <div style={{ fontSize:15, fontWeight:600, marginBottom:20 }}>Choose Your Package</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
                {SERVICES.map(s=>(
                  <div key={s.id} onClick={()=>{upd("service",s.id);}} style={{ border:`2px solid ${form.service===s.id?"rgba(232,160,32,0.6)":COLORS.border}`, borderRadius:12, padding:20, cursor:"pointer", background:form.service===s.id?COLORS.accentGlow:COLORS.bgCard, transition:"all .15s" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                      <span className={`badge badge-${s.id}`}>{s.name}</span>
                      <span className="syne" style={{ fontWeight:700, fontSize:18 }}>${s.price}</span>
                    </div>
                    {s.tasks.slice(0,4).map((t,i)=>(
                      <div key={i} style={{ fontSize:12, color:COLORS.textMuted, padding:"2px 0" }}>· {t}</div>
                    ))}
                  </div>
                ))}
              </div>
              <button className="btn btn-primary" style={{ marginTop:20 }} disabled={!form.service} onClick={()=>setStep(2)}>Continue →</button>
            </div>
          )}
          {step===2 && (
            <div className="fade-in">
              <div style={{ fontSize:15, fontWeight:600, marginBottom:20 }}>Select Date & Time</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                <div><label>Date</label><input type="date" value={form.date} onChange={e=>upd("date",e.target.value)} /></div>
                <div>
                  <label>Time</label>
                  <select value={form.time} onChange={e=>upd("time",e.target.value)}>
                    <option value="">Select time</option>
                    {["8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM"].map(t=>(
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div style={{ display:"flex", gap:10, marginTop:20 }}>
                <button className="btn btn-ghost" onClick={()=>setStep(1)}>← Back</button>
                <button className="btn btn-primary" disabled={!form.date||!form.time} onClick={()=>setStep(3)}>Continue →</button>
              </div>
            </div>
          )}
          {step===3 && (
            <div className="fade-in">
              <div style={{ fontSize:15, fontWeight:600, marginBottom:20 }}>Your Information</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                {[["name","Full Name","text"],["email","Email","email"],["phone","Phone","tel"],["make","Vehicle Make","text"],["model","Vehicle Model","text"],["year","Year","text"]].map(([k,l,t])=>(
                  <div key={k}><label>{l}</label><input type={t} value={form[k]} onChange={e=>upd(k,e.target.value)} placeholder={l} /></div>
                ))}
                <div style={{ gridColumn:"1/-1" }}><label>Notes (optional)</label><textarea value={form.notes} onChange={e=>upd("notes",e.target.value)} rows={3} placeholder="Any special requests..." /></div>
              </div>
              <div style={{ display:"flex", gap:10, marginTop:20 }}>
                <button className="btn btn-ghost" onClick={()=>setStep(2)}>← Back</button>
                <button className="btn btn-primary" onClick={()=>alert("Booking submitted! The customer would receive a confirmation email and the job appears on the dashboard.")}>
                  Confirm Booking + Pay Deposit
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────
const NAV = [
  { id:"dashboard", label:"Dashboard", icon:"🏠" },
  { id:"calendar", label:"Calendar", icon:"📅" },
  { id:"customers", label:"Customers", icon:"👥" },
  { id:"services", label:"Services", icon:"🔧" },
  { id:"photos", label:"Photos", icon:"📸" },
  { id:"invoices", label:"Invoices", icon:"📄" },
  { id:"employees", label:"Team", icon:"👨‍🔧" },
  { id:"analytics", label:"Analytics", icon:"📊" },
  { id:"ai", label:"AI Tools", icon:"🤖" },
  { id:"booking", label:"Booking Page", icon:"🌐" },
];

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleViewCustomer = (c) => { setSelectedCustomer(c); setPage("customer-profile"); };
  const handleBack = () => { setSelectedCustomer(null); setPage("customers"); };

  const renderPage = () => {
    switch(page) {
      case "dashboard": return <Dashboard setPage={setPage} />;
      case "calendar": return <CalendarView />;
      case "customers": return <Customers onViewCustomer={handleViewCustomer} />;
      case "customer-profile": return selectedCustomer ? <CustomerProfile customer={selectedCustomer} onBack={handleBack} /> : <Customers onViewCustomer={handleViewCustomer} />;
      case "services": return <ServicesPage />;
      case "photos": return <Photos />;
      case "invoices": return <Invoices />;
      case "employees": return <Employees />;
      case "analytics": return <Analytics />;
      case "ai": return <AIAssistant />;
      case "booking": return <BookingPage />;
      default: return <Dashboard setPage={setPage} />;
    }
  };

  return (
    <>
      <style>{css}</style>
      <div style={{ display:"flex", minHeight:"100vh", background:COLORS.bg }}>
        {/* Sidebar */}
        <div style={{ width:sidebarOpen?220:64, background:COLORS.bgCard, borderRight:`1px solid ${COLORS.border}`, display:"flex", flexDirection:"column", transition:"width .2s", flexShrink:0, position:"sticky", top:0, height:"100vh", overflowY:"auto", overflowX:"hidden" }}>
          <div style={{ padding:"20px 14px 16px", borderBottom:`1px solid ${COLORS.border}` }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:32, height:32, borderRadius:8, background:COLORS.accent, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span style={{ fontSize:16 }}>🚗</span>
              </div>
              {sidebarOpen && (
                <div>
                  <div className="syne" style={{ fontSize:15, fontWeight:800, letterSpacing:"-0.5px" }}>DetailFlow</div>
                  <div style={{ fontSize:10, color:COLORS.textMuted }}>Business Suite</div>
                </div>
              )}
            </div>
          </div>
          <nav style={{ padding:"12px 8px", flex:1 }}>
            {NAV.map(n=>(
              <div key={n.id} className={`nav-item ${page===n.id||page==="customer-profile"&&n.id==="customers"?"active":""}`} onClick={()=>{setPage(n.id);setSelectedCustomer(null);}} title={!sidebarOpen?n.label:""} style={{ justifyContent:sidebarOpen?"flex-start":"center" }}>
                <span style={{ fontSize:15, flexShrink:0 }}>{n.icon}</span>
                {sidebarOpen && <span>{n.label}</span>}
              </div>
            ))}
          </nav>
          <div style={{ padding:"12px 8px", borderTop:`1px solid ${COLORS.border}` }}>
            <div className="nav-item" onClick={()=>setSidebarOpen(p=>!p)} style={{ justifyContent:sidebarOpen?"flex-start":"center" }}>
              <span style={{ fontSize:15 }}>{sidebarOpen?"◀":"▶"}</span>
              {sidebarOpen && <span style={{ fontSize:12 }}>Collapse</span>}
            </div>
          </div>
        </div>

        {/* Main */}
        <div style={{ flex:1, minWidth:0, display:"flex", flexDirection:"column" }}>
          {/* Top Bar */}
          <div style={{ height:56, background:COLORS.bgCard, borderBottom:`1px solid ${COLORS.border}`, display:"flex", alignItems:"center", padding:"0 24px", gap:16, position:"sticky", top:0, zIndex:10 }}>
            <div style={{ flex:1 }}>
              <input placeholder="Search anything..." style={{ maxWidth:340, background:COLORS.bgSurface, fontSize:13 }} />
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:COLORS.success }} />
              <span style={{ fontSize:12, color:COLORS.textMuted }}>Live · {TODAY.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}</span>
              <div style={{ display:"flex", alignItems:"center", gap:8, padding:"6px 10px", background:COLORS.bgSurface, borderRadius:8, border:`1px solid ${COLORS.border}` }}>
                <Avatar name="Owner" size={22} />
                <span style={{ fontSize:13, fontWeight:500 }}>Admin</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div style={{ flex:1, padding:"28px 32px", overflowY:"auto" }}>
            {renderPage()}
          </div>
        </div>
      </div>
    </>
  );
}
