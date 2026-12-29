(()=>{
"use strict";
const $=id=>document.getElementById(id),set=(id,v)=>{$(id).textContent=v;},fmt=(v,n=3)=>v===null||!Number.isFinite(v)?"—":Number(v.toPrecision(n)).toString(),pct=v=>v===null?"—":(100*v).toFixed(2)+"%",clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),rad=d=>d*Math.PI/180;
const byId=(d,id)=>d.fields.find(f=>f.id===Number(id));
function color(v){
 const a=clamp(Math.abs(v),0,1), base=[18,33,48], target=v<0?[71,189,245]:[255,192,89];
 return base.map((q,i)=>Math.round(q+(target[i]-q)*Math.sqrt(a)));
}
function installOptions(select,fields,selected){
 select.replaceChildren();
 for(const f of fields){const o=document.createElement("option");o.value=f.id;o.textContent=(f.id===0?"Inverse-grid reference":f.name)+" · "+f.units;select.append(o);}
 select.value=String(selected);
}
const cache=new Map();
async function loadArchive(root){
 const url=new URL(root.dataset.archive,location.href),r=await fetch(url);
 if(!r.ok)throw Error("Archive index "+r.status);
 const meta=await r.json();
 return {meta,url:new URL(".",url)};
}
async function loadField(archive,field,n){
 let key=new URL(field.file,archive.url).href;
 if(!cache.has(key)){
  cache.set(key,(async()=>{
   const r=await fetch(key); if(!r.ok)throw Error("Array "+r.status);
   const b=await r.arrayBuffer();if(b.byteLength!==n*4)throw Error("Unexpected array length");
   const view=new DataView(b),arr=new Float32Array(n);
   for(let i=0;i<n;i++)arr[i]=view.getFloat32(i*4,true);
   return arr;
  })().catch(e=>{cache.delete(key);throw e;}));
 }
 return cache.get(key);
}
function download(name,txt,type="text/plain"){
 const u=URL.createObjectURL(new Blob([txt],{type})),a=document.createElement("a");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);
}
const css=(x)=>getComputedStyle(document.body).getPropertyValue(x).trim();
function drawSlice(c,arr,shape,z,max){
 const [nx,ny]=shape,tmp=document.createElement("canvas");tmp.width=nx;tmp.height=ny;
 const ctx=tmp.getContext("2d"),img=ctx.createImageData(nx,ny);
 for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
  const k=x+nx*y, v=arr[k+nx*ny*z]/Math.max(max,1e-30),col=color(v);
  img.data.set([...col,255],k*4);
 }
 ctx.putImageData(img,0,0);const dest=c.getContext("2d");dest.imageSmoothingEnabled=false;dest.drawImage(tmp,0,0,c.width,c.height);
}
async function compare(root){
 const ar=await loadArchive(root);let version=0,last={};
 function choose(){
  const d=ar.meta.cases[$("cmp-dim").value],dim=+$("cmp-dim").value;
  installOptions($("cmp-a"),d.fields,dim===3?10:14);installOptions($("cmp-b"),d.fields,dim===3?12:13);
  const z=$("cmp-slice");z.max=d.shape[2]-1;z.value=Math.floor(d.shape[2]/2);z.disabled=d.shape[2]===1;render();
 }
 async function render(){
  const ticket=++version,dim=+$("cmp-dim").value,d=ar.meta.cases[dim],a=byId(d,$("cmp-a").value),b=byId(d,$("cmp-b").value),z=+$("cmp-slice").value,n=d.shape.reduce((a,b)=>a*b);
  const allowed=a.units==="Pa"&&b.units==="Pa";
  $("cmp-scale").options[1].disabled=!allowed;
  if(!allowed&&$("cmp-scale").value==="shared")$("cmp-scale").value="independent";
  const shared=$("cmp-scale").value==="shared",peak=shared?Math.max(a.peak,b.peak):null;
  set("cmp-slice-label",d.shape[2]===1?"2D":z+" / "+(d.shape[2]-1));
  set("cmp-status","Loading signed archive data…");
  try{
   const data=await Promise.all([loadField(ar,a,n),loadField(ar,b,n)]);
   if(ticket!==version)return;
   [a,b].forEach((f,i)=>{
    const side=i?"b":"a",m=peak??f.peak;
    drawSlice($("cmp-canvas-"+side),data[i],d.shape,z,m);
    set("cmp-title-"+side,f.name);
    set("cmp-range-"+side,(shared?"Shared Pa scale: ":"Independent scale: ")+"−"+fmt(m,5)+" to +"+fmt(m,5)+" "+f.units);
    set("cmp-hover-"+side,"Move across the image to inspect a voxel.");
    const s=ar.meta.scores.find(s=>s.dim===dim&&s.id===f.id),el=$("cmp-score-"+side);el.replaceChildren();
    for(const [label,value] of [["Held RF",s?pct(s.heldRF):"—"],["Vessel fit",s?pct(s.vesselFitNRMSE):"—"]]){
      const box=document.createElement("div"),strong=document.createElement("strong");box.textContent=label;strong.textContent=value;box.append(strong);el.append(box);
    }
    last[side]={arr:data[i],shape:d.shape,z,units:f.units};
   });
   set("cmp-status",dim+"D · "+d.shape.slice(0,dim).join(" × ")+" grid · "+(shared?"shared calibrated Pa display":"independent global-peak display; compare morphology only")+".");
  }catch(e){if(ticket===version)set("cmp-status","Could not load archive: "+e.message);}
 }
 $("cmp-dim").addEventListener("change",choose);
 for(const id of ["cmp-a","cmp-b","cmp-scale","cmp-slice"])$(id).addEventListener("input",render);
 for(const side of ["a","b"])$("cmp-canvas-"+side).addEventListener("pointermove",e=>{
  const m=last[side];if(!m)return;
  const rect=e.currentTarget.getBoundingClientRect(),[nx,ny]=m.shape,x=clamp(Math.floor((e.clientX-rect.left)/rect.width*nx),0,nx-1),y=clamp(Math.floor((e.clientY-rect.top)/rect.height*ny),0,ny-1);
  const v=m.arr[x+nx*(y+ny*m.z)];set("cmp-hover-"+side,"Grid ("+x+", "+y+", "+m.z+") : "+fmt(v,7)+" "+m.units);
 });
 choose();
}
async function volume(root){
 const ar=await loadArchive(root),d=ar.meta.cases[3],[nx,ny,nz]=d.shape,n=nx*ny*nz,c=$("vol-canvas"),ctx=c.getContext("2d");
 let arr=null,f=null,points=[],total=0,seq=0;
 installOptions($("vol-field"),d.fields,10);
 function project(x,y,z){
  const a=rad(+$("vol-yaw").value),b=rad(+$("vol-pitch").value),sx=x*Math.cos(a)-y*Math.sin(a),sy=x*Math.sin(a)+y*Math.cos(a),sz=z*Math.cos(b)-sy*Math.sin(b),depth=sy*Math.cos(b)+z*Math.sin(b),scale=6.5*(+$("vol-zoom").value/100);
  return [c.width*.50+sx*scale,c.height*.50-sz*scale,depth];
 }
 function pick(){
  if(!arr)return;
  const t=+$("vol-threshold").value/100*f.peak,sign=$("vol-sign").value,ids=[];
  for(let k=0;k<arr.length;k++){const v=arr[k];if(Math.abs(v)>=t&&v!==0&&(sign==="abs"||(sign==="positive"?v>0:v<0)))ids.push(k);}
  total=ids.length;const stride=Math.max(1,Math.ceil(total/25000));points=[];
  for(let i=0;i<ids.length;i+=stride){const k=ids[i],x=k%nx,y=Math.floor(k/nx)%ny,z=Math.floor(k/(nx*ny));points.push([x-(nx-1)/2,y-(ny-1)/2,z-(nz-1)/2,arr[k]/Math.max(f.peak,1e-30)]);}
  draw();
 }
 function draw(){
  for(const [id,suffix] of [["threshold","%"],["yaw","°"],["pitch","°"],["zoom","%"]])set("vol-"+id+"-label",$("vol-"+id).value+suffix);
  ctx.fillStyle="#101e2c";ctx.fillRect(0,0,c.width,c.height);
  const corners=[];for(let z of [-nz/2,nz/2])for(let y of [-ny/2,ny/2])for(let x of [-nx/2,nx/2])corners.push(project(x,y,z));
  ctx.strokeStyle="#78939b";ctx.globalAlpha=.65;ctx.lineWidth=1.3;
  for(let i=0;i<8;i++)for(let j=0;j<3;j++){const k=i^(1<<j);if(i<k){ctx.beginPath();ctx.moveTo(...corners[i].slice(0,2));ctx.lineTo(...corners[k].slice(0,2));ctx.stroke();}}
  ctx.globalAlpha=1;
  const render=points.map(p=>[...project(...p.slice(0,3)),p[3]]).sort((a,b)=>a[2]-b[2]);
  for(const [x,y,depth,v] of render){const col=color(v);ctx.fillStyle="rgb("+col.join(",")+")";const r=2.1+Math.abs(v)*1.5;ctx.fillRect(x-r/2,y-r/2,r,r);}
  const origin=project(-nx/2,-ny/2,-nz/2);ctx.font="bold 15px sans-serif";
  for(const [axis,pt,col] of [["x",project(nx/2,-ny/2,-nz/2),"#f3bf89"],["y",project(-nx/2,ny/2,-nz/2),"#8de5be"],["z",project(-nx/2,-ny/2,nz/2),"#7ccaff"]]){
   ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(origin[0],origin[1]);ctx.lineTo(pt[0],pt[1]);ctx.stroke();ctx.fillStyle=col;ctx.fillText(axis,pt[0]+5,pt[1]-5);
  }
  ctx.font="15px sans-serif";ctx.fillStyle="#dfebed";ctx.fillText("55 × 47 × 39 voxels · 0.25 mm pitch",16,26);
  if(f)set("vol-status",f.name+" · "+f.units+" · qualifying "+total.toLocaleString()+" / "+n.toLocaleString()+" · rendered "+points.length.toLocaleString()+" · cutoff "+fmt(f.peak*(+$("vol-threshold").value/100),5)+" "+f.units+".");
 }
 async function change(){
  const ticket=++seq,field=byId(d,$("vol-field").value);set("vol-status","Loading "+field.name+"…");
  try{const data=await loadField(ar,field,n);if(ticket!==seq)return;arr=data;f=field;pick();}catch(e){if(ticket===seq)set("vol-status","Could not load volume: "+e.message);}
 }
 $("vol-field").addEventListener("change",change);
 for(const id of ["sign","threshold"])$("vol-"+id).addEventListener("input",pick);
 for(const id of ["yaw","pitch","zoom"])$("vol-"+id).addEventListener("input",draw);
 $("vol-reset").addEventListener("click",()=>{for(const [id,v] of [["yaw",35],["pitch",25],["zoom",100],["threshold",20],["sign","abs"]])$("vol-"+id).value=v;pick();});
 let drag=null;
 c.addEventListener("pointerdown",e=>{drag=[e.clientX,e.clientY,+$("vol-yaw").value,+$("vol-pitch").value];c.setPointerCapture(e.pointerId);});
 c.addEventListener("pointermove",e=>{if(!drag)return;let az=drag[2]+(e.clientX-drag[0])*.7;$("vol-yaw").value=((az+180)%360+360)%360-180;$("vol-pitch").value=clamp(drag[3]-(e.clientY-drag[1])*.6,-85,85);draw();});
 for(const ev of ["pointerup","pointercancel","lostpointercapture"])c.addEventListener(ev,()=>drag=null);
 draw();change();
}
function axes(ctx,c,xmax,ymax,xlabel,ylabel,opts={}){
 const m={l:72,r:30,t:25,b:63},w=c.width-m.l-m.r,h=c.height-m.t-m.b,x=v=>m.l+w*v/xmax,y=v=>m.t+h*(1-v/ymax);
 ctx.fillStyle="#101e2c";ctx.fillRect(0,0,c.width,c.height);
 ctx.font="13px sans-serif";ctx.strokeStyle="#395261";ctx.fillStyle="#d5e5e9";
 for(let i=0;i<=5;i++){let q=i/5;ctx.beginPath();ctx.moveTo(x(q*xmax),m.t);ctx.lineTo(x(q*xmax),m.t+h);ctx.moveTo(m.l,y(q*ymax));ctx.lineTo(m.l+w,y(q*ymax));ctx.stroke();ctx.textAlign="center";ctx.fillText(fmt(q*xmax,4),x(q*xmax),m.t+h+21);ctx.textAlign="right";ctx.fillText(fmt(q*ymax,4),m.l-10,y(q*ymax)+4);}
 ctx.textAlign="center";ctx.font="bold 15px sans-serif";ctx.fillText(xlabel,m.l+w/2,c.height-13);ctx.save();ctx.translate(18,m.t+h/2);ctx.rotate(-Math.PI/2);ctx.fillText(ylabel,0,0);ctx.restore();return{x,y};
}
async function benchmark(root){
 const ar=await loadArchive(root),c=$("bm-chart"),ctx=c.getContext("2d");let visible=[],positions=[];
 function draw(){
  const dim=$("bm-dim").value,query=$("bm-filter").value.toLowerCase().trim(),key=$("bm-sort").value;
  visible=ar.meta.scores.filter(r=>(dim==="all"||String(r.dim)===dim)&&r.method.toLowerCase().includes(query)).sort((a,b)=>key==="method"?a.method.localeCompare(b.method):key==="pearson"?b.pearson-a.pearson:(a[key]??Infinity)-(b[key]??Infinity));
  const rows=$("bm-rows");rows.replaceChildren();
  for(const r of visible){const tr=document.createElement("tr");for(const v of [r.dim+"D",r.method,r.units,pct(r.heldRF),pct(r.vesselFitNRMSE),r.pearson.toFixed(4)]){const td=document.createElement("td");td.textContent=v;tr.append(td);}rows.append(tr);}
  const xmax=Math.max(10,Math.ceil(Math.max(0,...ar.meta.scores.map(r=>r.heldRF*100))/20)*20),ymax=Math.max(10,Math.ceil(Math.max(0,...ar.meta.scores.map(r=>r.vesselFitNRMSE*100))/20)*20);
  const a=axes(ctx,c,xmax,ymax,"Withheld RF error (%)","Vessel fitted error (%)");positions=[];
  for(const r of visible){const x=a.x(r.heldRF*100),y=a.y(r.vesselFitNRMSE*100);ctx.fillStyle=r.dim===2?"#0da39d":"#d99835";ctx.strokeStyle="#e5f2f4";ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,6,0,2*Math.PI);ctx.fill();ctx.stroke();positions.push({x,y,r});}
  set("bm-status",visible.length+" of "+ar.meta.scores.length+" archived records. Plot axes fixed to the full archive for comparison.");if(!visible.length){ctx.fillStyle="#d5e5e9";ctx.textAlign="center";ctx.fillText("No matching methods",c.width/2,c.height/2);}
  $("bm-export").disabled=visible.length===0;
 }
 for(const id of ["bm-dim","bm-filter","bm-sort"])$(id).addEventListener("input",draw);
 $("bm-export").addEventListener("click",()=>{const keys=["dim","method","units","heldRF","vesselFitNRMSE","pearson"];download("LumiBox_filtered_archived_scores.csv",keys.join(",")+"\n"+visible.map(r=>keys.map(k=>r[k]??"").join(",")).join("\n")+"\n","text/csv");});
 c.addEventListener("pointermove",e=>{const rect=c.getBoundingClientRect(),x=(e.clientX-rect.left)*c.width/rect.width,y=(e.clientY-rect.top)*c.height/rect.height;const hit=positions.find(p=>Math.hypot(p.x-x,p.y-y)<10);if(hit)set("bm-status",hit.r.dim+"D "+hit.r.method+" · held RF "+pct(hit.r.heldRF)+" · vessel fit "+pct(hit.r.vesselFitNRMSE));else set("bm-status",visible.length+" of "+ar.meta.scores.length+" archived records.");});
 draw();
}
function physics(){
 const c=$("ph-chart"),ctx=c.getContext("2d"),ids=["mu","phi","gamma","depth","distance","speed"];
 function draw(){
  const [mu,phi,gamma,z,d,speed]=ids.map(k=>+$("ph-"+k).value),local=phi*Math.exp(-mu*z/1000),pressure=gamma*mu*local,t=d/1000/speed*1e6;
  for(const k of ids)set("ph-"+k+"-out",$("ph-"+k).value);
  set("ph-local",local.toFixed(3));set("ph-pressure",pressure.toFixed(3));set("ph-time",t.toFixed(3));
  set("ph-equation","Φ = "+phi+" × exp(−"+mu+" × "+(z/1000).toFixed(4)+") = "+local.toFixed(3)+" J/m²; p₀ = "+gamma+" × "+mu+" × "+local.toFixed(3)+" = "+pressure.toFixed(3)+" Pa.");
  const a=axes(ctx,c,30,1,"Depth (mm)","Normalized surface value");
  ctx.lineWidth=3;ctx.strokeStyle="#84e1d0";ctx.beginPath();for(let i=0;i<=300;i++){const x=i/10,y=Math.exp(-mu*x/1000);if(i===0)ctx.moveTo(a.x(x),a.y(y));else ctx.lineTo(a.x(x),a.y(y));}ctx.stroke();
  ctx.strokeStyle="#ffbf63";ctx.lineWidth=1.6;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(a.x(z),a.y(0));ctx.lineTo(a.x(z),a.y(1));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle="#ffbf63";ctx.beginPath();ctx.arc(a.x(z),a.y(Math.exp(-mu*z/1000)),6,0,Math.PI*2);ctx.fill();
 }
 ids.forEach(k=>$("ph-"+k).addEventListener("input",draw));
 $("ph-reset").addEventListener("click",()=>{ids.forEach((k,i)=>$("ph-"+k).value=[100,50,.12,10,20,1500][i]);draw();});draw();
}
function citation(){
 const hash="0dc0cfa6a3187ff9fb7aea1318ce8e0f1c9c01c4e65694c20a71df67733f9fab";
 const formats={bib:"@misc{lumibox_rc5_private,\n  title = {LumiBox for 2D and 3D photoacoustic simulation and reconstruction},\n  year = {2026},\n  howpublished = {Private author-review candidate, version 1.0.0-rc.5},\n  note = {Creators and public DOI pending; SHA-256: "+hash+"}\n}",text:"LumiBox for 2D and 3D photoacoustic simulation and reconstruction. Version 1.0.0-rc.5, private author-review candidate (2026). Creators and public DOI pending. SHA-256: "+hash+"."};
 function show(){set("cite-output",formats[$("cite-format").value]);set("cite-status","Provisional review record only; not a final software citation.");}
 $("cite-format").addEventListener("change",show);
 $("cite-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("cite-output").textContent);set("cite-status","Copied provisional record.");}catch{set("cite-status","Clipboard unavailable; select the record and copy manually.");}});
 $("cite-download").addEventListener("click",()=>download("LumiBox_private_candidate."+($("cite-format").value==="bib"?"bib":"txt"),$("cite-output").textContent));show();
}
function run(){
 const init=[["lb-compare",compare,"cmp-status"],["lb-volume",volume,"vol-status"],["lb-benchmark",benchmark,"bm-status"],["lb-physics",physics,"ph-equation"],["lb-citation",citation,"cite-status"]];
 for(const [id,fn,status] of init){const node=$(id);if(node&&!node.dataset.ready){node.dataset.ready="true";Promise.resolve().then(()=>fn(node)).catch(e=>set(status,"Unable to initialize: "+e.message));}}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();
