const nav=document.getElementById("nav");
document.getElementById("menu").onclick=()=>nav.classList.toggle("open");
nav.querySelectorAll("a").forEach(a=>a.onclick=()=>nav.classList.remove("open"));
document.querySelectorAll(".tabs[data-tabs] button").forEach(b=>b.onclick=()=>{
  const s=b.closest("section");
  s.querySelectorAll(".tabs[data-tabs] button,.panel").forEach(e=>e.classList.remove("on"));
  b.classList.add("on");document.getElementById(b.dataset.t).classList.add("on");});
document.querySelectorAll(".tabs[data-filter] button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".tabs[data-filter] button").forEach(e=>e.classList.remove("on"));b.classList.add("on");
  document.querySelectorAll("ul.refs li").forEach(li=>li.hidden=b.dataset.f!="all"&&li.dataset.type!=b.dataset.f);});
const views=[...document.querySelectorAll("main section")].map(s=>s.id);
function route(){
  const id=location.hash.slice(1);
  if(id=="main"&&document.querySelector("main section.view")){document.getElementById("main").focus();return;}
  const v=views.includes(id)?id:"home";
  document.querySelectorAll("main section").forEach(s=>s.classList.toggle("view",s.id==v));
  nav.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+v));
  document.title=(v=="home"?"CarbonSense":document.querySelector("#"+v+" h1").textContent+" | CarbonSense");
  window.scrollTo(0,0);
}
addEventListener("hashchange",route);route();
const gEl=document.getElementById("gantt");
if(gEl){
  const leads=["Project manager","Data lead","Website lead","Community lead"];
  const tasks=[["Planning and partner agreements",1,1,0],["Research and Philippine carbon values",1,2,1],["Household survey and baseline data",2,3,3],["Forecasting tool development and testing",2,4,1],["Tool design and build",2,4,2],["Usability testing and revisions",4,4,2],["Household onboarding (same 100 households)",4,5,3],["Community workshops (5)",4,5,3],["Ambassador training",5,6,3],["Monthly check-ins and monitoring",4,6,0],["Post-pilot evaluation and analysis",6,6,1],["Final report and sustainability plan",6,6,0]];
  let h='<div class="g"><div class="h" style="grid-row:1;grid-column:1;text-align:left">Task</div>';
  for(let m=1;m<=6;m++)h+=`<div class="h" style="grid-row:1;grid-column:${m+1}">M${m}</div>`;
  tasks.forEach((t,i)=>{const r=i+2;
    h+=`<div class="t" style="grid-row:${r};grid-column:1">${t[0]}<span><i style="background:var(--g${t[3]})"></i>${leads[t[3]]}</span></div>`;
    for(let m=1;m<=6;m++)h+=`<div class="c" style="grid-row:${r};grid-column:${m+1}"></div>`;
    h+=`<div class="b" role="img" aria-label="${t[0]}: M${t[1]} to M${t[2]}, ${leads[t[3]]}" style="grid-row:${r};grid-column:${t[1]+1}/${t[2]+2};background:var(--g${t[3]})"></div>`;});
  gEl.innerHTML=h+'</div><div class="key">'+leads.map((l,i)=>`<span><i style="background:var(--g${i})"></i>${l}</span>`).join("")+'</div>';
}

if(document.getElementById("bill")){
  const DEMO={rate:12,grid:0.7,lpgKg:11,lpgCo2:2.9,lpgPrice:900,trip:0.9}; /* demo placeholders: replace with cited values */
  const $=id=>document.getElementById(id),n=x=>Math.round(x).toLocaleString("en-PH");
  const q=id=>Math.max(0,+$(id).value||0);
  function calc(){
    const cut=q("cut")/100,bill=q("bill"),lpg=q("lpg"),trips=q("trips");
    const p=[["Electricity",bill/DEMO.rate*DEMO.grid,0],["Cooking (LPG)",lpg*DEMO.lpgKg*DEMO.lpgCo2*(1-cut),1],["Travel",trips*4*DEMO.trip,3]];
    const tot=p.reduce((a,x)=>a+x[1],0),mx=Math.max(...p.map(x=>x[1]),1);
    $("cutv").textContent=Math.round(cut*100)+"%";
    $("co2").textContent=n(tot);
    $("cost").textContent="₱"+n(bill+lpg*DEMO.lpgPrice*(1-cut));
    $("bars").innerHTML=p.map(x=>`<div class="brow"><span>${x[0]}</span><i style="width:${x[1]/mx*60}%;background:var(--g${x[2]})"></i>${n(x[1])} kg</div>`).join("");
    $("save").textContent=cut?`With ${Math.round(cut*100)}% less LPG you save about ${n(lpg*DEMO.lpgKg*DEMO.lpgCo2*cut)} kg CO₂e and ₱${n(lpg*DEMO.lpgPrice*cut)} a month.`:"Move the slider to test a “what if.”";
  }
  ["bill","lpg","trips","cut"].forEach(id=>$(id).addEventListener("input",calc));calc();
}
