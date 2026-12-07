"use strict";
const data=[
{name:"Sample A",proof:{java:"Built a Java inventory application.",sql:"Wrote SQL reports for stock levels and purchase orders."}},
{name:"Sample B",proof:{java:"Built a Java API for a team project.",git:"Reviewed pull requests and maintained Git branches.",testing:"Wrote unit tests for API validation and failure cases."}},
{name:"Sample C",proof:{sql:"Queried sales and inventory tables with SQL.",git:"Maintained a shared Git repository for reporting scripts."}}
];
const names={java:"Java",sql:"SQL",git:"Git",testing:"Testing"};
const presets={data:["java","sql"],delivery:["java","git","testing"]};
const get=id=>document.getElementById(id), checks=[...document.querySelectorAll(".demo-options input")],tabs=[...document.querySelectorAll("[data-preset]")];
const build=get("build-plan"),approve=get("approve-plan"),report=get("export-run"),plan=get("sample-plan"),status=get("sample-status"),comparison=get("comparison"),results=get("sample-results");
let pending=null, lastRun=null, downloadable=null;
const read=()=>checks.filter(x=>x.checked).map(x=>x.value);
const label=skills=>skills.map(k=>names[k]).join(" + ");
function rank(skills){return data.map(c=>({name:c.name,matches:skills.filter(k=>Object.hasOwn(c.proof,k)).map(k=>[names[k],c.proof[k]])})).sort((a,b)=>b.matches.length-a.matches.length||a.name.localeCompare(b.name,"en"));}
function reset(){
 pending=null;downloadable=null;report.disabled=true;approve.disabled=true;build.disabled=!read().length;comparison.hidden=true;results.replaceChildren();
 status.textContent="Approve a fresh plan to see results.";
 plan.textContent=build.disabled?"Select at least one skill.":"Review the proposed action before running it.";
 const key=read().join("|");
 for(const t of tabs)t.setAttribute("aria-pressed",String(presets[t.dataset.preset].join("|")===key));
}
for(const c of checks)c.addEventListener("change",reset);
for(const t of tabs)t.onclick=()=>{const set=presets[t.dataset.preset];for(const c of checks)c.checked=set.includes(c.value);reset();};
build.onclick=()=>{
 const skills=read();if(!skills.length)return;pending=Object.freeze(skills);downloadable=null;report.disabled=true;approve.disabled=false;
 comparison.hidden=true;results.replaceChildren();status.textContent="Waiting for approval.";
 plan.textContent="Compare three fictional profiles against "+label(skills)+". Read sample text only; nothing is sent or stored.";
};
function node(tag,str,cls){const n=document.createElement(tag);n.textContent=str;if(cls)n.className=cls;return n;}
approve.onclick=()=>{
 if(!pending)return; const skills=pending;pending=null;approve.disabled=true;
 const rows=rank(skills);
 results.replaceChildren(...rows.map(row=>{const li=node("li","");li.append(node("strong",row.name,"candidate-title"),node("span",row.matches.length+" / "+skills.length+" matched","criteria-score"));if(!row.matches.length)li.append(node("p","No confirmed matches."));for(const [name,proof] of row.matches)li.append(node("p",name+": "+proof));return li;}));
 const before=lastRun?.rows[0], after=rows[0];
 if(before&&label(lastRun.skills)!==label(skills)){
  comparison.hidden=false;
  comparison.textContent=before.name===after.name?after.name+" stays first under the new criteria. Compare the evidence below.":label(lastRun.skills)+" → "+label(skills)+": "+after.name+" replaces "+before.name+" at the top.";
 }
 downloadable={skills,rows,comparison:comparison.hidden?"":comparison.textContent};lastRun=downloadable; report.disabled=false;
 status.textContent="Ranked by matches for "+label(skills)+". Ties are ordered by sample name.";
 plan.textContent="Approved and completed. Change criteria to compare another run.";
};
report.onclick=()=>{
 if(!downloadable)return;
 const d=downloadable;
 const lines=["BAKORE DYNAMICS | SHORTLIST WALKTHROUGH","Fictional profiles. No hiring decision.","Criteria: "+label(d.skills)];
 if(d.comparison)lines.push("Comparison: "+d.comparison);
 d.rows.forEach((r,i)=>{lines.push("",(i+1)+". "+r.name+" ("+r.matches.length+"/"+d.skills.length+" matches)");r.matches.forEach(([s,p])=>lines.push(" - "+s+": "+p));});
 const url=URL.createObjectURL(new Blob([lines.join("\r\n")],{type:"text/plain;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download="bakore-sample-evidence.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('open',!open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open');}));
