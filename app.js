'use strict';
const {steps,next,fixture}=demoCore;
const $=id=>document.getElementById(id);
const key='agencyos-demo:v1';
let stage=0;
try{const n=Number(localStorage.getItem(key));if(Number.isInteger(n)&&n>=0&&n<=3) stage=n}catch{}
function render(){
 $('progress').value=stage;
 $('status').textContent=steps[stage].status+' · revision '+stage;
 $('advance').textContent=steps[stage].action;
 $('advance').disabled=stage===3;
 document.querySelectorAll('#steps li').forEach((li,i)=>li.classList.toggle('done',i<stage));
 $('log').replaceChildren(...steps.slice(0,stage+1).reverse().map(({event})=>{const li=document.createElement('li');li.textContent=event;return li;}));
}
function save(){try{localStorage.setItem(key,String(stage))}catch{}render()}
$('advance').onclick=()=>{stage=next(stage,stage);save()};
$('reset').onclick=()=>{stage=0;$('receipt').textContent='';save()};
const descriptions={
 android:['Android · Kotlin + Compose','The owner uses one app to read the shared RoadMap, inspect agent activity and review update metadata. Here, the browser plays that role and stores demo progress locally.'],
 worker:['Cloudflare Workers · API boundary','The mobile app and agents call authorized operations over HTTPS. The Worker checks identity and scope before forwarding a request. This demo performs no network requests to the Worker.'],
 db:['Supabase · shared state','RoadMap revisions, checkpoints and evidence live in a shared database. An expected revision prevents an old write from replacing newer work. This demo uses local sample state, not Supabase.'],
 mcp:['MCP · agent access','Dev and Jefatura act with distinct identities and permissions. A status badge on the RoadMap never triggers inference by itself. The three roles here are simulated by the guided buttons.'],
 fcm:['Firebase · delivery and acknowledgement','Firebase delivers notices; the Android installation can acknowledge receipt separately. This demo does not send/receive push notifications.'],
 ota:['Google Drive · private OTA artifacts','The app reads authorized update metadata and checks the download hash and signing identity before it can be installed. Below, the browser checks a harmless fixture hash; it does not fetch or verify any APK signature.']
};
const tabs=[...document.querySelectorAll('[data-key]')];
function service(btn){tabs.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));const [name,detail]=descriptions[btn.dataset.key];const strong=document.createElement('strong');const p=document.createElement('p');strong.textContent=name;p.textContent=detail;$('service').replaceChildren(strong,p);}
tabs.forEach(b=>b.onclick=()=>service(b));service(tabs[0]);
$('verify').onclick=async()=>{
 try{
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(fixture));
 const hex=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');
 $('receipt').textContent=hex==='74c7873a35209d449c2e0bb6e8b3b5629feb7b3a686d9e76fcc4d4c486c7af70'?'Sample SHA-256 verified: '+hex:'Hash mismatch. Sample update rejected.';
 }catch{$('receipt').textContent='Hash check needs HTTPS or localhost.'}
};
render();
