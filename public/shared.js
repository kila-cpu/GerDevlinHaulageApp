/* Devlin Haulage demo - data shared by the phone app (app.html) and the office backend (admin.html).
   Both pages read and write the same localStorage key, so a load submitted on the phone shows in the office. */
/* ---------------- icons ---------------- */
const sv=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={
 truck:sv('<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 8.38A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>'),
 tipper:sv('<path d="M2 15h11l-2-7H4z"/><path d="M13 15h3V9h3l3 3v3h-2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 18h8"/>'),
 quarry:sv('<path d="M2 20h20"/><path d="m4 20 5-9 3 4 2-3 6 8"/><path d="M15 6h.01M18 4h.01M19 8h.01"/>'),
 site:sv('<path d="M3 21h18"/><path d="M5 21V8l7-4 7 4v13"/><path d="M9 21v-6h6v6"/>'),
 home:sv('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
 user:sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
 bell:sv('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>'),
 sun:sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
 chev:sv('<path d="m9 18 6-6-6-6"/>'),
 back:sv('<path d="M19 12H5M12 19l-7-7 7-7"/>'),
 search:sv('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
 lock:sv('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
 plus:sv('<path d="M12 5v14M5 12h14"/>'),
 check:sv('<path d="M20 6 9 17l-5-5"/>'),
 checks:sv('<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>'),
 camera:sv('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>'),
 doc:sv('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h6M8 13h8M8 17h5"/>'),
 pdf:sv('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h6"/>'),
 clip:sv('<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'),
 pen:sv('<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>'),
 pin:sv('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
 x:sv('<path d="M18 6 6 18M6 6l12 12"/>'),
 print:sv('<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'),
 mail:sv('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
 clock:sv('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
 swap:sv('<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'),
 logout:sv('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
 refresh:sv('<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>'),
 scale:sv('<path d="M12 3v18M5 21h14M6 7h12"/><path d="m6 7-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>'),
 map:sv('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
 newload:sv('<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 8.38A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/><path d="M8 8v5M5.5 10.5h5"/>'),
 tip:sv('<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 8.38A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/><path d="m5 10 2 2 4-4"/>'),
 scan:sv('<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h10M7 12h10M7 16h6"/>'),
 folder:sv('<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'),
 bookmark:sv('<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>'),
 save:sv('<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>'),
 signal:sv('<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 4v16"/>'),
 wifi:sv('<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>'),
 batt:sv('<rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2"/><rect x="4" y="9" width="10" height="6" fill="currentColor" stroke="none"/>'),
};
const icSm=(ic,s=14)=>ic.replace('<svg',`<svg width="${s}" height="${s}"`);

/* ---------------- reference data ---------------- */
const COMPANY={name:'Ger Devlin Haulage & Plant Hire Ltd',addr:'Knockfadda, Roundwood, Co. Wicklow.',mobile:'087 051 7983 / 086 270 1843',permit:'NWCPO - 21 - 12579'};
const USERS=[
 {id:'u1',num:101,name:'Gerard',full:'Gerard Devlin',init:'G',emp:'GDH-001',email:'gerard@devlinhaulage.ie',pin:'4821',access:'FullAccess',job:'Driver',status:'Active',phone:'087 051 7983',role:'Owner / Driver',reg:'201-WW-1187',start:'01 Mar 2004'},
 {id:'u2',num:102,name:'Sean',full:'Sean Devlin',init:'S',emp:'GDH-014',email:'sean@devlinhaulage.ie',pin:'1355',access:'GeneralAccess',job:'Driver',status:'Active',phone:'086 455 2190',role:'HGV Driver (Class C+E)',reg:'191-WW-4127',start:'12 Apr 2017'},
 {id:'u3',num:103,name:'Marie',full:'Marie Devlin',init:'M',emp:'GDH-022',email:'marie@devlinhaulage.ie',pin:'0845',access:'GeneralAccess',job:'Driver',status:'Active',phone:'085 310 7764',role:'HGV Driver (Class C)',reg:'221-WW-8840',start:'03 Sep 2020'},
 {id:'u4',num:104,name:'Kila',full:'Kila Dunne',init:'K',emp:'GDH-000',email:'kila@devlinhaulage.ie',pin:'1114',access:'FullAccess',job:'Driver',status:'Active',phone:'087 000 0000',role:'HGV Driver (Class C+E)',reg:'191-WW-4127',start:'01 Jan 2022'},
];
const BASE_USERS=JSON.parse(JSON.stringify(USERS));
const TRUCKS=[
 {reg:'201-WW-1187',type:'Artic',desc:'Scania R500 · tipper trailer'},
 {reg:'191-WW-4127',type:'Artic',desc:'DAF XF 480 · tipper trailer'},
 {reg:'221-WW-8840',type:'5 Axle',desc:'Volvo FMX 5-axle tipper'},
 {reg:'182-WW-2263',type:'Grab',desc:'MAN TGS 8-wheel grab'},
 {reg:'171-WW-3390',type:'Rigid',desc:'DAF CF 4-axle rigid tipper'},
 {reg:'211-WW-5502',type:'Tractor',desc:'Fendt 724 · dump trailer'},
];
const JOBS=['Driver'];
const QUARRIES=['Annamoe Quarry, Annamoe','Kilmacanogue Quarry, Kilmacanogue','Ballinaclash Sand Pit, Rathdrum','Hollywood Quarry, Hollywood'];
const CUSTOMERS=['Kinsella Civils Ltd','O\'Toole Building Contractors','Murphy Groundworks','Wicklow County Council','Private / Cash Sale'];
const SITES=['Housing site, Newtownmountkennedy','N11 junction works, Kilmacanogue','School extension, Ashford','Farmyard, Roundwood','Main St, Rathdrum','Knockfadda yard, Roundwood'];
const COUNCILS=['Wicklow County Council','Dún Laoghaire-Rathdown','South Dublin County Council','Dublin City Council','Kildare County Council','Wexford County Council','Carlow County Council'];
const FACILITIES=['Rathnew Soil Recovery · WFP-WW-19-0004-01','Arklow C&D Recycling · W0271-02','Blessington Inert Recovery · W0228-01','Ballymore Eustace Restoration · WFP-KE-20-0031-01'];
// docket books, as printed on the paper dockets
const LOAD_TYPES={
 Artic:{prefix:'AR ',title:'ARTIC LOAD',col:'ARTIC Load',start:18251},
 '5 Axle':{prefix:'5A ',title:'5 AXLE',col:'5 AXLE',start:2651},
 Grab:{prefix:'',title:'GRAB LOAD',col:'Loaded by GRAB',start:3452},
 Rigid:{prefix:'RG ',title:'RIGID LOAD',col:'RIGID Load',start:1201},
 Tractor:{prefix:'TR ',title:'TRACTOR LOAD',col:'TRACTOR Load',start:801},
};
const FULL_LOAD={Artic:28,'5 Axle':20,Grab:12,Rigid:16,Tractor:11}; // tonnes ticked as a full load
const WORK_START=3651;
const WASTE=[['Concrete','17 01 01'],['Bituminous mixtures','17 03 02'],['Soil and stones','17 05 04'],['Mixed construction & Demolition Waste','17 09 04']];
const ewc=d=>(WASTE.find(w=>w[0]===d)||[])[1]||'';
// client's load categories and types (from their category list, 27/11/2026)
const MATERIALS={
 'Stone':['6"','4"','3"','1.5"','Clause 804','1.5" & 2" Clean','Washed Sand. Pipe Bedding (6mm chips)','Dust','T0','T1','T2','T3','2-4 mm Grit','Pea Gravel','6mm Chip','20mm Chip','Rock','6" Clean','3" Clean','Building Stone','Gravel','Boulders','40mm Round Stone','6F2','CL 505','10mm Pebble','20mm Pebble','808 Ugma','804 Ugma','14mm Pebble'],
 'Soil & Stone':['17 05 04'],
 'CAT B Soil & Stone PFAS':['170504'],
 'Article 27 Soil':['Soil A27 NBP-'],
 'Shale':['Shale'],
 'CAT C Soil Stone':['CAT C','17 05 04'],
 'Green Waste / mixed cte/tar':['17 01 01 mixed green / Ceramics'],
 'Manhole Covers':[],
 'Scraw':['17 05 04'],
 'CAT B 1 Soil & Stone':['17 05 04','17 01 01'],
 'Concrete Mix Ceramics':['17.01.06'],
 'Machinery':['000000'],
 'Tar':['17 03 02'],
 'Concrete & Tar Mixed':['Concrete & Tar Mixed','Soil & Concrete Mixed'],
 'Sand':['Building Sand','Plastering Sand','ESB Sand'],
 'Topsoil':['Topsoil'],
 'Concrete / Rubble':['17 01 01'],
 'Soil & Stone (Clay)':['17 05 04'],
};
// EWC code from a type like "17 05 04", "170504", "17.01.06" or "17 01 01 mixed green"
const ewcOf=t=>{const d=String(t||'').replace(/\D/g,'');return /^17\d{4}/.test(d)?d.slice(0,2)+' '+d.slice(2,4)+' '+d.slice(4,6):''};
const CHECK_ITEMS=[
 ['Cab & Controls',['Tachograph & driver card','Warning lamps / dashboard','Steering & brakes','Horn, wipers & washers','Mirrors & windscreen','Seat belts']],
 ['Vehicle Exterior',['Tyres & wheel nuts','Lights, indicators & markers','Air & electrical lines','Fuel / oil / water leaks','Number plates & mudguards','AdBlue level']],
 ['Tipper Body / Trailer',['Tipping gear & hydraulics','Tailgate & locks','Sheeting system','Body & chassis condition','Fifth wheel & kingpin (artic)','PTO disengaged']],
];
const TOTAL_ITEMS=CHECK_ITEMS.reduce((a,[,i])=>a+i.length,0);

/* ---------------- helpers ---------------- */
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAY=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const p2=n=>String(n).padStart(2,'0');
const D=iso=>new Date(iso);
const hm=iso=>{const d=D(iso);return p2(d.getHours())+':'+p2(d.getMinutes())};
const fmtLong=iso=>{const d=D(iso);return `${DAY[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()} at ${hm(iso)}`};
const fmtShort=iso=>{const d=D(iso);return `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`};
const fmtDMY=iso=>{const d=D(iso);return `${p2(d.getDate())}/${p2(d.getMonth()+1)}/${d.getFullYear()}`};
const sameDay=(a,b)=>D(a).toDateString()===D(b).toDateString();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jsq=s=>esc(String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'"));
const uid=()=>Math.random().toString(36).slice(2,9);
const t1=n=>Number(n||0).toFixed(1);
const mins=(a,b)=>Math.max(0,Math.round((D(b)-D(a))/60000));
const hrsFmt=m=>`${Math.floor(m/60)}h ${p2(m%60)}m`;
function ago(days,h,m){const d=new Date();d.setDate(d.getDate()-days);d.setHours(h,m,0,0);return d.toISOString()}
function weekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d}
const truck=reg=>TRUCKS.find(t=>t.reg===reg)||TRUCKS[0];
const typeTag=t=>t==='quarry'?`<span class="tag quarry">${icSm(I.quarry,12)}Quarry</span>`:`<span class="tag site">${icSm(I.site,12)}Site</span>`;
function fakeSig(seed){let s=seed*9301%233;const r=()=>{s=(s*9301+49297)%233280;return s/233280};let d=`M10 ${40+r()*10}`;let x=10;for(let i=0;i<7;i++){x+=18+r()*14;d+=` Q${x-10} ${5+r()*20} ${x} ${30+r()*25}`}
 return 'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 70"><path d="${d}" stroke="#1d3fa3" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`)}

/* ---------------- state ---------------- */
const KEY='devlin-demo-v19';
let S;
function seed(){
 const st={user:null,clock:{},shifts:[],checks:[],loads:[],nextNo:{...Object.fromEntries(Object.entries(LOAD_TYPES).map(([k,v])=>[k,v.start])),Work:WORK_START},customers:[...CUSTOMERS],quarries:[...QUARRIES],sites:[...SITES],facilities:[...FACILITIES],sigTemplates:{}};
 // shifts: last 6 working days for every driver
 USERS.forEach((u,ui)=>{let n=0;for(let d=1;n<6&&d<14;d++){const x=new Date();x.setDate(x.getDate()-d);if(x.getDay()===0||x.getDay()===6)continue;n++;
  const inH=6+(d+ui)%2,inM=[2,15,48,30,5,51][(d+ui)%6],outH=16+(d+ui)%3,outM=[12,40,5,55,20,33][(d*2+ui)%6];
  const night=(d+ui*3)%7===2; // the odd overnight away
  st.shifts.push({id:uid(),driver:u.name,in:ago(d,inH,inM),out:ago(d,outH,outM),job:'Driver',reg:u.reg,km:120+((d*37+ui*53)%260),overnight:night,subsistence:null})}});
 const allOk={};CHECK_ITEMS.forEach(([,it])=>it.forEach(i=>allOk[i]={ok:true,rem:''}));
 const mkCk=(u,d,h,m,odo,rem,sd)=>({id:uid(),reg:u.reg,driver:u.name,date:ago(d,h,m),odo,remarks:rem,items:allOk,nil:!rem,photos:[],sig:fakeSig(sd)});
 st.checks=[mkCk(USERS[3],1,6,58,'318,442','',2),mkCk(USERS[1],1,6,21,'318,442','',3),mkCk(USERS[2],1,7,9,'204,117','Nearside wing mirror loose - tightened at yard',5),mkCk(USERS[3],2,7,4,'318,206','',7),mkCk(USERS[0],2,6,40,'402,881','',9)];
 const signed=['T. Kinsella','P. O\'Toole','D. Murphy','S. Hughes','J. Byrne'];
 const L=(kind,lt,u,d,h,m,f,status,sd)=>{const n=kind==='work'?st.nextNo.Work++:st.nextNo[lt]++;return {id:uid(),no:n,kind,ltype:lt,status,date:ago(d,h,m),tippedAt:status==='Tipped'?ago(d,h+1,m):null,driver:u.name,reg:u.reg,
  customer:'',orderNo:'PO-'+(2200+n%97),from:'',to:'',la:'',cat:'',mat:'',weight:'',stone:'',comments:'',workDone:'',docketImg:null,
  custSig:status!=='Draft'?fakeSig(sd):null,drvSig:status!=='Draft'?fakeSig(sd+5):null,signedBy:status!=='Draft'?signed[sd%5]:'',...f}};
 // a few weeks of loads so the office side has something to report on
 let rs=7;const rnd=()=>{rs=(rs*9301+49297)%233280;return rs/233280};const pick=a=>a[Math.floor(rnd()*a.length)];
 const CAP={Artic:[26,29],'5 Axle':[18,21],Grab:[10,14],Rigid:[14,17],Tractor:[10,12]};
 const QCATS=['Stone','Stone','Stone','Sand','Topsoil'],SCATS=['Soil & Stone','Concrete / Rubble','Tar','Concrete & Tar Mixed','CAT C Soil Stone','Soil & Stone (Clay)','Scraw'];
 const raw=[];
 for(let d=19;d>=1;d--){const x=new Date();x.setDate(x.getDate()-d);if(x.getDay()===0||x.getDay()===6)continue;
  USERS.forEach((u,ui)=>{if(u.name==='Gerard'&&rnd()<.5)return;const n=2+Math.floor(rnd()*3);let h=7+ui%2;
   for(let k=0;k<n;k++){const t=truck(u.reg),q=rnd()<.55,cat=q?pick(QCATS):pick(SCATS),types=MATERIALS[cat];
    const [lo,hi]=CAP[t.type];raw.push({d,h,m:Math.floor(rnd()*50),u,kind:q?'quarry':'site',lt:t.type,f:{customer:pick(CUSTOMERS.slice(0,4)),from:q?pick(QUARRIES):pick(SITES),to:q?pick(SITES):pick(FACILITIES),la:pick(COUNCILS.slice(0,3)),cat,mat:types.length?pick(types):'',weight:+(lo+rnd()*(hi-lo)).toFixed(1)}});h+=2}})}
 raw.push({d:4,h:9,m:0,u:USERS[0],kind:'work',lt:null,f:{customer:CUSTOMERS[4],workDone:'Grab hire - cleared spoil heap at rear of house, 4 hrs',hours:4},st:'Complete'});
 raw.push({d:2,h:13,m:30,u:USERS[1],kind:'work',lt:null,f:{customer:CUSTOMERS[2],workDone:'Low loader - moved 13t excavator from Ashford to Roundwood yard',hours:3},st:'Complete'});
 raw.sort((a,b)=>b.d-a.d||a.h-b.h);
 st.loads=raw.map((r,i)=>L(r.kind,r.lt,r.u,r.d,r.h,r.m,r.f,r.st||'Tipped',i)).reverse();
 st.loads.unshift(L('site','Grab',USERS[1],1,16,10,{customer:CUSTOMERS[3],from:SITES[1],la:COUNCILS[0],to:FACILITIES[0],cat:'Concrete / Rubble',mat:'17 01 01'},'Draft',5));
 // office-side state
 st.materials=JSON.parse(JSON.stringify(MATERIALS));
 st.sources=[...QUARRIES,...SITES];            // Source Address list (where loads are collected)
 st.destinations=[...FACILITIES,...SITES];     // Destination Address list (where loads are delivered / tipped)
 const tday=ago(0,7,0);
 st.templates=[
  {id:'t1',date:tday,driver:'Sean',kind:'quarry',customer:CUSTOMERS[0],from:QUARRIES[0],to:SITES[0],cat:'Stone',mat:'Clause 804',weight:'',full:true},
  {id:'t2',date:tday,driver:'Marie',kind:'site',customer:CUSTOMERS[2],from:SITES[2],to:FACILITIES[0],cat:'Soil & Stone (Clay)',mat:'17 05 04',weight:'',full:true},
  {id:'t3',date:tday,driver:'Kila',kind:'site',customer:CUSTOMERS[1],from:SITES[4],to:FACILITIES[1],cat:'Soil & Stone',mat:'17 05 04',weight:27.86,full:true},
  {id:'t4',date:tday,driver:'Gerard',kind:'quarry',customer:CUSTOMERS[3],from:QUARRIES[3],to:SITES[1],cat:'Shale',mat:'Shale',weight:26.58,full:false},
  {id:'t5',date:tday,driver:'Kila',kind:'quarry',customer:CUSTOMERS[0],from:QUARRIES[0],to:SITES[0],cat:'Stone',mat:'6F2',weight:'',full:true},
 ];
 st.rates={material:{},vehicle:{Artic:9.5,'5 Axle':10.5,Grab:12,Rigid:11,Tractor:8},subsistence:40};
 MATERIALS.Stone.forEach((t,i)=>st.rates.material['Stone|'+t]=i<12?10:0); // tonne rates as supplied by the client
 const lastWk=new Date(weekStart());lastWk.setDate(lastWk.getDate()-7); // older weeks already invoiced, last week still to check
 st.loads.forEach(l=>{if(l.kind!=='work'&&l.status==='Tipped'&&D(l.date)<lastWk)l.rateStatus='Confirmed'});
 st.shifts.forEach(x=>{if(D(x.in)<lastWk){x.approved=true;if(x.overnight)x.subsistence=40}}); // the office has already added subsistence on older weeks
 const bad=st.checks.find(c=>c.driver==='Marie');bad.items={...allOk,'Lights, indicators & markers':{ok:false,x:true,rem:'Nearside marker light out'}};bad.nil=false;bad.defect={status:'Open'};
 // today: three drivers are out working through their scheduled jobs (templates); Kila hasn't started
 st.templates.push({id:'t6',date:tday,driver:'Marie',kind:'site',customer:CUSTOMERS[2],from:SITES[2],to:FACILITIES[0],cat:'Soil & Stone (Clay)',mat:'17 05 04',weight:'',full:true},
  {id:'t7',date:tday,driver:'Gerard',kind:'quarry',customer:CUSTOMERS[3],from:QUARRIES[3],to:SITES[1],cat:'Shale',mat:'Shale',weight:26.58,full:false});
 const job=(tid,u,h,m,status,sd)=>{const tp=st.templates.find(x=>x.id===tid),vt=truck(u.reg).type;
  st.loads.unshift(L(tp.kind,vt,u,0,h,m,{customer:tp.customer,from:tp.from,to:tp.to,la:COUNCILS[0],cat:tp.cat,mat:tp.mat,weight:+tp.weight||(vt==='Artic'?28:20),templateId:tid},status,sd));
  tp.loadId=st.loads[0].id};
 st.checks.push(mkCk(USERS[1],0,6,40,'319,010','',11),mkCk(USERS[2],0,6,55,'204,388','',12),mkCk(USERS[0],0,7,2,'403,120','',13));
 job('t2',USERS[2],7,20,'Tipped',21);job('t7',USERS[0],7,45,'Tipped',22);job('t6',USERS[2],9,40,'Tipped',23);job('t1',USERS[1],8,5,'Loaded',24);job('t4',USERS[0],10,50,'Draft',25);
 st.loads.filter(l=>sameDay(l.date,new Date())).forEach(l=>{if(l.status==='Tipped')l.tippedAt=new Date(D(l.date).getTime()+70*60000).toISOString()});
 [[USERS[0],6,58],[USERS[1],6,32],[USERS[2],6,47]].forEach(([u,h,m])=>st.clock[u.id]={since:ago(0,h,m),job:'Driver',reg:u.reg});
 // quarry loads carry the scanned quarry docket; older weeks are checked and invoiced
 st.loads.forEach((l,i)=>{if(l.kind==='quarry'&&l.status!=='Draft')l.uploads=[{id:uid(),label:'Quarry Docket',gen:true,scanned:true,at:l.date}].concat(i%4===0?[{id:uid(),label:'Weighbridge Ticket',gen:true,scanned:true,at:l.date}]:[]);
  if(l.kind==='site'){if(l.status==='Tipped'){l.tipNo='TD-'+(51000+((l.no||0)*13)%8999);l.uploads=[{id:uid(),label:'Tip Docket',gen:true,scanned:true,at:l.tippedAt||l.date}]}else l.weight=''}
  if(l.kind!=='work'&&l.status==='Tipped'){l.ic={weight:D(l.date)<lastWk||i%3!==0};if(D(l.date)<lastWk){const d=new Date(D(l.date));l.invoiced={no:'INV-'+(26000+d.getMonth()*10+(d.getDate()>15?1:0)),at:new Date(d.getTime()+3*864e5).toISOString()}}}});
 st.empDocs={};USERS.forEach(u=>{const n=u.num;st.empDocs[u.id]=EMP_DOCS.slice(0,3+(n%3)).map((t,i)=>{const d=new Date();d.setMonth(d.getMonth()+((n*7+i*11)%40)-2);d.setDate(10+i);return {id:uid(),title:t,file:fileOf(t),expiry:d.toISOString(),added:new Date(Date.now()-864e5*(30+i*40)).toISOString(),by:'office'}})});
 return st;
}
/* ---------------- employee documents ---------------- */
const EMP_DOCS=['Driving Licence','Driver CPC Card','Digital Tachograph Card','Safe Pass','Medical Certificate','Manual Handling','Quarry Site Induction'];
const fileOf=t=>t.replace(/[^a-z0-9]+/gi,'-').toLowerCase()+'.pdf';
function empDocs(u){S.empDocs=S.empDocs||{};return S.empDocs[u.id]||(S.empDocs[u.id]=[])}
const docStatus=dc=>{if(!dc.expiry)return 'Valid';const e=D(dc.expiry),n=new Date();return e<n?'Expired':e<new Date(Date.now()+60*864e5)?'Expiring soon':'Valid'};
const docPillCls={Expired:'red','Expiring soon':'amber',Valid:'green'};
/* ---------------- docket uploads (scanned / photographed, each labelled) ---------------- */
const DOC_LABELS=['Quarry Docket','Weighbridge Ticket','Delivery Docket','Tip Docket','Waste Transfer Form','Other'];
const loadUploads=l=>l.uploads||(l.docketImg?[{id:'d0',img:l.docketImg,label:'Quarry Docket',scanned:l.docketScanned}]:[]);
function upSrc(u,l){if(u.img)return u.img;const tip=u.label==='Tip Docket',q=shortOf(tip?l.to:l.from),w=+l.weight||0,tare=l.ltype==='Artic'?14.6:l.ltype==='5 Axle'?12.2:9.8,g=(w+tare).toFixed(2);
 const t=(y,txt,sz=13,wt=400,x=24)=>`<text x="${x}" y="${y}" font-family="Courier New,monospace" font-size="${sz}" font-weight="${wt}" fill="#222">${txt}</text>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="480" viewBox="0 0 360 480"><rect width="360" height="480" fill="#fbfaf6"/><rect x="8" y="8" width="344" height="464" fill="none" stroke="#bbb" stroke-dasharray="4 3"/>`+
  t(44,q.toUpperCase(),17,700)+t(64,u.label.toUpperCase(),12,700)+t(84,'Ticket No: '+(tip&&l.tipNo?l.tipNo:40000+(l.no||0)*7%9999))+`<line x1="24" x2="336" y1="98" y2="98" stroke="#999"/>`+
  t(124,'Date: '+fmtDMY(l.date))+t(146,'Time: '+hm(l.date))+t(168,'Reg : '+l.reg)+t(190,'Haulier: Ger Devlin Haulage')+t(212,'Cust: '+String(l.customer||'').slice(0,26).replace(/&/g,'&amp;'))+
  t(234,'Product: '+String(l.mat||l.cat||'').slice(0,22).replace(/&/g,'&amp;').replace(/"/g,'in'))+`<line x1="24" x2="336" y1="252" y2="252" stroke="#999"/>`+
  t(280,'GROSS  '+g+' t',15,700)+t(306,'TARE   '+tare.toFixed(2)+' t',15,700)+t(332,'NETT   '+w.toFixed(2)+' t',15,700)+`<line x1="24" x2="336" y1="350" y2="350" stroke="#999"/>`+
  t(380,tip?'Received by facility':'Weighbridge operator',11)+`<path d="M40 420c20-24 34 10 52-8s30-6 46 4 22-14 40-2" fill="none" stroke="#1a3a8a" stroke-width="2"/>`+t(456,'Not a tax invoice',10)+`</svg>`;
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}
const shortOf=s=>String(s||'').split(/[,·]/)[0].trim();
/* ---------------- invoicing checklist (per load) ---------------- */
const invItems=l=>[
 {k:'signed',t:'Docket signed by driver and customer',auto:!!(l.custSig&&l.drvSig),lock:true},
 l.kind==='quarry'?{k:'img',t:'Quarry docket uploaded',auto:loadUploads(l).some(u=>u.label!=='Load Photo'),lock:true}:{k:'lic',t:'Facility and licence number on the docket',auto:!!l.to},
 ...(l.kind==='site'?[{k:'tip',t:'Tip docket number and photo',auto:!!l.tipNo&&loadUploads(l).some(u=>u.label==='Tip Docket'),lock:true}]:[]),
 {k:'weight',t:'Weight checked against the docket',auto:false},
 {k:'po',t:'Customer order / PO number',auto:!!l.orderNo}];
const invDone=(l,i)=>i.lock?i.auto:(l.ic&&l.ic[i.k]!==undefined?!!l.ic[i.k]:i.auto);
const invProg=l=>{const it=invItems(l);return {n:it.filter(i=>invDone(l,i)).length,of:it.length}};
const invState=l=>l.invoiced?'Invoiced':(p=>p.n===p.of?'Ready to invoice':'Checklist open')(invProg(l));
// today's overview: scheduled = every load started today, in progress = drafts, completed = fully submitted
const todaysLoads=()=>S.loads.filter(l=>sameDay(l.date,new Date()));
function loadState(){try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}if(!S)S=seed();applyShared()}
// office-editable lists feed back into the reference data the app uses
function applyShared(){(S.extraTrucks||[]).forEach(t=>{if(!TRUCKS.some(x=>x.reg===t.reg))TRUCKS.push(t)});
 // employees edited / added / deleted in the office
 USERS.length=0;BASE_USERS.concat(S.extraUsers||[]).forEach(b=>{if((S.removedUsers||[]).includes(b.id))return;USERS.push({...b,...((S.staff||{})[b.id]||{})})});
 if(S.materials){Object.keys(MATERIALS).forEach(k=>delete MATERIALS[k]);Object.assign(MATERIALS,JSON.parse(JSON.stringify(S.materials)))}
}
const facLabel=f=>f.permit&&!/^n\/?a$/i.test(f.permit)?`${f.name} · ${f.permit}`:f.name;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('Could not save - storage full')}}
const me=()=>USERS.find(u=>u.id===S.user);
const myClock=()=>S.clock[S.user];
const checkedToday=()=>S.checks.some(c=>c.driver===me()?.name&&sameDay(c.date,new Date()));
const myLoadsToday=()=>S.loads.filter(l=>l.driver===me().name&&l.status!=='Draft'&&sameDay(l.date,new Date()));
const weekMins=()=>{const ws=weekStart();let m=S.shifts.filter(s=>s.driver===me().name&&D(s.in)>=ws).reduce((a,s)=>a+mins(s.in,s.out),0);const c=myClock();if(c)m+=mins(c.since,new Date());return m};

/* ---------------- charging (office) ---------------- */
const matKey=l=>l.cat+'|'+(l.mat||'');
const matRate=l=>S.rates.material[matKey(l)]??0;        // tonne rate for the category/type
const custRate=l=>{const r=S.custMeta?.[l.customer]?.rates;return r&&r[l.ltype]!=null&&r[l.ltype]!==''?+r[l.ltype]:null};
const vehRate=l=>custRate(l)??S.rates.vehicle[l.ltype]??0;            // haulage rate for the vehicle type
const suggestedRate=l=>+(matRate(l)+vehRate(l)).toFixed(2);
const rateOf=l=>l.rateOverride!=null?l.rateOverride:suggestedRate(l);
const rateStatus=l=>l.rateStatus||'Suggested';
const loadCharge=l=>l.kind==='work'?0:+(Number(l.weight||0)*rateOf(l)).toFixed(2);
const eur=n=>'€'+Number(n||0).toLocaleString('en-IE',{minimumFractionDigits:2,maximumFractionDigits:2});
// keep two open tabs (phone + office) in step
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue&&typeof onSharedChange==='function'){const u=S.user;S=JSON.parse(e.newValue);applyShared();if(typeof KEEP_USER!=='undefined'&&KEEP_USER)S.user=u;onSharedChange()}});

/* ---------------- docket + checklist paper (used by app and admin) ---------------- */
const docketNo=l=>l.kind==='work'?String(l.no||S.nextNo.Work):(LOAD_TYPES[l.ltype]?.prefix||'')+(l.no&&(!l.book||l.book===l.ltype)?l.no:S.nextNo[l.ltype]);
const row=(l,v)=>`<div class="prow"><span class="pl">${l}</span><span class="pv">${v}</span></div>`;
const head=(title,sub,no,noLbl)=>`<div class="ptop"><img src="logo.jpg" alt=""><div class="pt">GER DEVLIN HAULAGE &amp; PLANT HIRE LTD<small>${title}${sub?' · '+sub:''}</small></div>${no?`<div class="pno"><small>${noLbl}</small>${no}</div>`:''}</div>`;
function loadPaper(l){const work=l.kind==='work',lt=LOAD_TYPES[l.ltype]||{},q=l.kind==='quarry';
 const tr=(a,b)=>`<tr><td class="pl2">${a}</td><td class="v">${b}</td></tr>`;
 const sig=(img,name)=>(img?`<img class="psig" src="${img}">`:'')+(name?` <span>${esc(name)}</span>`:'');
 let h=`<div class="paper dk">${!work&&lt.title?`<div class="dk-title">${lt.title}</div>`:''}
 <div class="dk-head"><img src="docket-header.jpg" alt="${COMPANY.name}"><div class="dk-no">Docket No: <b>${esc(docketNo(l))}</b></div></div>
 <table class="dk-t">${tr('Date',fmtDMY(l.date))}${tr('Customer',esc(l.customer))}${work?'':tr('Site Collected From',esc(l.from))}${tr('Vehicle Registration',esc(l.reg))}${tr('Driver',esc(l.driver))}`;
 if(work)h+=`${tr('Hours',esc(l.hours||''))}</table><div class="dk-wd"><b>Work Done :</b><div class="v">${esc(l.workDone)}</div></div>
  <div class="dk-sign"><b>Signed By:</b> ${sig(l.custSig,l.signedBy)}</div>`;
 else h+=`${tr('Local Authority Area',esc(l.la||''))}${tr('Facility &amp; Licence No<br>Delivered to',esc(l.to))}</table>
  <table class="dk-t dk-w"><tr><th style="width:42%">Category</th><th>Type</th><th class="red">${lt.col||''}</th></tr>
  <tr><td>${esc(l.cat||'')}</td><td class="v">${esc(l.mat||'')}</td><td class="v">${l.weight?t1(l.weight)+' t':''}</td></tr>
  <tr><td>Signed by Loader:</td><td colspan="2" class="v">${sig(l.custSig,l.signedBy)}</td></tr></table>
  <div class="prow" style="margin-top:6px"><span class="pl">Driver Signature</span><span class="pv">${sig(l.drvSig,'')}</span></div>
  ${l.orderNo?row('Customer Order No.',esc(l.orderNo)):''}${l.comments?row('Comments',esc(l.comments)):''}${l.tippedAt?row('Tipped',fmtLong(l.tippedAt)):''}${l.tipNo?row('Tip Docket No.',esc(l.tipNo)):''}${l.kind==='site'&&!l.weight?row('Weight','Recorded from the tip docket when tipped'):''}`;
 h+=`${loadUploads(l).map(u=>`<div style="margin-top:8px;font-weight:700">${esc(u.label)}</div><img src="${upSrc(u,l)}" style="width:100%;max-width:360px;border:1px solid #ccc;margin-top:4px">`).join('')}
 <div class="pmeta">${l.status==='Draft'?'DRAFT - not yet signed':`Signed ${fmtLong(l.date)} · generated by the Devlin Haulage app · sent to customer &amp; office`}</div></div>`;
 return h}
function checkPaper(c){return `<div class="paper">${head('Vehicle Checklist','Daily walkaround')}
 <div style="display:flex;gap:8px"><div style="flex:1">${row('Reg',esc(c.reg))}</div><div style="flex:1">${row('Odometer',esc(c.odo))}</div></div>
 ${row('Driver',esc(c.driver))}${row('Date',fmtLong(c.date))}${row('Remarks',esc(c.remarks))}
 <table class="ptable"><tr><th>Item</th><th>Checked</th><th>Remark</th></tr>${CHECK_ITEMS.map(([s,its])=>`<tr><td colspan="3" style="background:#e5e7eb;font-weight:700">${s}</td></tr>`+its.map(i=>`<tr><td>${i}</td><td style="text-align:center;font-weight:700;color:${c.items[i]?.x?'#c0262d':'#111'}">${c.items[i]?.ok?'&#10003;':c.items[i]?.x?'&#10007;':''}</td><td>${esc(c.items[i]?.rem||'')}</td></tr>`).join('')).join('')}</table>
 <div>NIL Defects: <b>${c.nil?'Yes':'No'}</b></div>${row('Signature',c.sig?`<img class="psig" src="${c.sig}">`:'')}
 ${c.photos.length?c.photos.map(p=>`<img class="pimg" src="${p}">`).join(''):''}</div>`}

