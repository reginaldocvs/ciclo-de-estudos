/* Fila de envio dos cadernos para a conta (Firebase de mentira, com demora): nada que entra na fila durante um envio pode se perder.
   Partes: dois cadernos salvos juntos; vários de uma vez; o mesmo caderno editado durante o envio (a versão anunciada é a do conteúdo);
   erro em um deles (os outros vão; ele fica na fila e vai depois); página fechada no meio (continua de onde parou); duas janelas.
   Uso: node lint/qzfila.mjs */
import puppeteer from 'puppeteer-core';import fs from 'fs';const W=ms=>new Promise(r=>setTimeout(r,ms));
let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync(new URL('../dados/exemplo.json',import.meta.url),'utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.rvf=null;delete S0.qc;delete S0.qa;
const T0=Date.now()-3600e3,J0=JSON.stringify(S0),U='users/u1/ciclo/';let cloud={},LAG=150,deny='',log=[];
const FAKE=`window.firebase={apps:[],initializeApp(){this.apps.push(1)},auth(){return{getRedirectResult:async()=>null,onAuthStateChanged(cb){setTimeout(()=>cb({uid:'u1',displayName:'T',email:'t@t'}),30)}}},
 firestore(){const doc=p=>({get:async()=>{const r=await window.__cg(p);return{exists:!!r.d,data:()=>r.d}},set:async d=>{const r=await window.__cs(p,d);if(r.no)throw new Error('negado')},
  onSnapshot(cb){let last=null,dead=false;const tick=async()=>{if(dead)return;const r=await window.__cg(p);if(dead)return;const k=JSON.stringify(r.d||null);if(k!==last){last=k;cb({exists:!!r.d,data:()=>r.d})}};tick();const iv=setInterval(tick,300);return()=>{dead=true;clearInterval(iv)}}});
 return{collection:c=>({doc:id=>doc(c+'/'+id)})}}};`;
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,protocolTimeout:180000});const errs=[];
async function page(ctx){const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.setViewport({width:1280,height:860});await p.setBypassServiceWorker(true);await p.setRequestInterception(true);
 p.on('request',r=>{if(/gstatic\.com\/firebasejs/.test(r.url()))return r.respond({status:200,contentType:'text/javascript',body:/firebase-app-compat/.test(r.url())?FAKE:''});r.continue()});
 await p.exposeFunction('__cg',async k=>{await W(40);return{d:cloud[k]?JSON.parse(JSON.stringify(cloud[k])):null}});
 await p.exposeFunction('__cs',async(k,d)=>{await W(/\/q-/.test(k)?LAG:40);if(deny&&k.includes('q-'+deny))return{no:1};cloud[k]=d;if(/\/q-/.test(k))log.push(k.slice(U.length));return{}});return p}
const ready=async p=>{for(let i=0;i<80;i++){if(await p.evaluate(()=>typeof SY!=='undefined'&&SY.status==='on'&&QX.on&&!document.getElementById('sygate')).catch(()=>0))return;await W(150)}throw new Error('Error: o app não ficou pronto')};
async function start(){cloud={};log=[];deny='';LAG=150;cloud[U+'meta']={ts:T0,n:1,dev:'A',size:J0.length};cloud[U+'c0']={d:J0,ts:T0};
 const ctx=b.createBrowserContext?await b.createBrowserContext():await b.createIncognitoBrowserContext(),p=await page(ctx);await p.goto('http://localhost:8765/manifest.json');
 await p.evaluate((d,t)=>{localStorage.clear();localStorage.setItem('ciclo-estudos-v2',d);localStorage.setItem('ciclo-welcome-skip','1');localStorage.setItem('ciclo-dev','A');localStorage.setItem('ciclo-sync',JSON.stringify({ts:t,dirty:false,lts:t}))},J0,T0);
 await p.goto('http://localhost:8765/');await ready(p);return{ctx,p}}
/* salva como o app salva: lista em S e conteúdo por qSave */
const add=(p,ids,tx='texto')=>p.evaluate((ids,tx)=>{const subj=(S.subjects&&S.subjects[0]&&S.subjects[0].id)||'';ids.forEach(id=>{if(!qcM(id))qcL().push({id,subj,ses:null,nome:'Caderno '+id,n:0,ce:0,me:0,v:0,d:Date.now()});qSave(id,{qs:[{id:id+'1',t:'CE',e:tx,g:'C'}]})});save()},ids,tx);
const idle=async(p,n=80)=>{for(let i=0;i<n;i++){if(await p.evaluate(()=>!QBUSY&&!qPend().length))return true;await W(150)}return false};
const inCloud=id=>{const m=cloud[U+'q-'+id];if(!m)return null;let j='';for(let i=0;i<m.n;i++)j+=(cloud[U+'q-'+id+'-'+i]||{d:''}).d;try{return{mv:m.v,o:JSON.parse(j)}}catch(e){return{mv:m.v,o:null}}};
const same=async(p,id)=>{const c=inCloud(id),l=await p.evaluate(id=>JSON.stringify(qLoad(id)),id);return!!c&&JSON.stringify(c.o)===l&&c.mv===c.o.v};
const all=async(p,ids)=>{const r=[];for(const id of ids)if(!await same(p,id))r.push(id);return r};
{const{ctx,p}=await start();await add(p,['da','db']);await idle(p);const f=await all(p,['da','db']);ok(!f.length,'dois cadernos salvos juntos: os dois vão para a conta'+(f.length?' (faltou '+f+')':''));await ctx.close()}
{const{ctx,p}=await start(),L=Array.from({length:12},(_,i)=>'v'+i);await add(p,L);await idle(p);const f=await all(p,L);ok(!f.length,'doze de uma vez: todos vão'+(f.length?' (faltou '+f+')':''));ok(L.every(id=>log.filter(k=>k==='q-'+id).length===1),'cada um é enviado uma vez só');await ctx.close()}
{const{ctx,p}=await start();await add(p,['ed'],'velho');await W(60);await p.evaluate(()=>{const o=qLoad('ed');o.qs[0].e='novo';qSave('ed',o)});let mix=false;for(let i=0;i<30;i++){const c=inCloud('ed');if(c&&c.o&&c.mv>c.o.v)mix=true;await W(40)}await idle(p);
 ok(await same(p,'ed')&&inCloud('ed').o.qs[0].e==='novo','caderno editado durante o envio: a conta fica com a edição');ok(!mix,'a versão anunciada na conta nunca é mais nova que o conteúdo');await ctx.close()}
{const{ctx,p}=await start();deny='e1';await add(p,['e0','e1','e2']);await W(2500);const f=await all(p,['e0','e2']);ok(!f.length&&await p.evaluate(()=>!QBUSY&&qPend().join()==='e1'),'erro em um: os outros vão e só ele fica na fila');
 deny='';await p.evaluate(()=>render());await idle(p);ok(await same(p,'e1'),'quando dá certo, ele vai também');await ctx.close()}
{const{ctx,p}=await start(),L=['p0','p1','p2','p3','p4'];await add(p,L);await W(900);await p.goto('http://localhost:8765/manifest.json');await W(300);const n0=log.filter(k=>k==='q-p0').length;await p.goto('http://localhost:8765/');await ready(p);await p.evaluate(()=>render());await idle(p);
 const f=await all(p,L);ok(!f.length,'página fechada no meio: o resto vai na próxima abertura'+(f.length?' (faltou '+f+')':''));ok(n0===1&&log.filter(k=>k==='q-p0').length===1,'e o que já tinha ido não é enviado de novo');await ctx.close()}
{const{ctx,p}=await start(),L=['j0','j1','j2','j3'];LAG=1500;await add(p,L);await W(200);const p2=await page(ctx);await p2.goto('http://localhost:8765/');await ready(p2);const ro=await p.evaluate(()=>!!window.__ro);
 await add(p2,['j0'],'da segunda janela');await add(p2,['j4']);LAG=150;await W(3200);await p2.evaluate(()=>render());await idle(p2);const f=await all(p2,[...L,'j4']);
 ok(ro&&!f.length&&inCloud('j0').o.qs[0].e==='da segunda janela','outra janela assume durante o envio: nada sai da fila sem ter ido'+(f.length?' (faltou '+f+')':''));await ctx.close()}
ok(!errs.length,'sem erros de script '+errs.slice(0,2).join(' | '));
await b.close();process.exit(bad?1:0);
