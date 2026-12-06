import puppeteer from 'puppeteer-core';import './dl.mjs'; /* backups e outros downloads dos testes em saida/backups-teste */
export const W=ms=>new Promise(r=>setTimeout(r,ms));
/* cd: contagem de 5 s antes de iniciar o foco (desligada nos testes, que clicam direto em Iniciar; o teste fcd liga) */
/* qzall: blocos da aba Questões todos abertos (ciclo-qzo "*"), para os testes acharem os cadernos; o teste dos blocos desliga */
export async function open({w=1280,h=800,fresh=true,data=null,off=0,cd=false,qzall=true}={}){
 if(qzall&&fresh)data={'ciclo-qzo':'{"*":1}',...(data||{})};
 const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,protocolTimeout:120000});
 const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push('pageerror: '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
 await p.evaluateOnNewDocument(()=>{const D=Date,off=()=>+(localStorage.getItem('__fkoff')||0);class F extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+off())}static now(){return D.now()+off()}};window.Date=F});
 await p.evaluateOnNewDocument(()=>{window.__acessoUrl=''});
 if(process.env.ACTLOG){const fs=await import('fs');fs.mkdirSync(process.env.ACTLOG,{recursive:true});const F=`${process.env.ACTLOG}/${process.pid}-${Date.now()}.txt`,seen=new Set();await p.exposeFunction('__actlog',a=>{if(!seen.has(a)){seen.add(a);fs.appendFileSync(F,a+'\n')}});
  await p.evaluateOnNewDocument(()=>{const L=e=>{const t=e.target&&e.target.closest&&e.target.closest('[data-act]');if(t&&window.__actlog)window.__actlog(t.dataset.act)};document.addEventListener('click',L,true);document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')L(e)},true)})} /* check final: anota cada ação tocada (lint/cobertura.mjs) */ /* nenhum teste avisa o script real de pedidos de acesso */
 await p.setViewport({width:w,height:h,deviceScaleFactor:1});
 await p.goto('http://localhost:8765/');if(fresh)await p.evaluate(()=>localStorage.clear());if(process.env.FKOFF)data={...(data||{}),__fkoff:process.env.FKOFF}; /* check final: abrir dados com datas no futuro (estado do simzero) */if(data)await p.evaluate(d=>{for(const k in d)localStorage.setItem(k,d[k])},data);await p.goto('http://localhost:8765/');await W(500);if(!cd)await p.evaluate(()=>{try{S.cdOff=true;save()}catch(e){}});
 return {b,p,errs};
}
export const mk=p=>({
 ev:(f,...a)=>p.evaluate(f,...a),
 /* seletor do app (selField): abre pela seta/campo e escolhe a opção; sel lê o texto mostrado; opts lista as opções (e as indisponíveis com !) */
 pick:async(key,val)=>{const z=ms=>new Promise(r=>setTimeout(r,ms));await p.evaluate(k=>{if(!document.querySelector(`[data-act=spick][data-id^="${CSS.escape(k)}:"]`)){const o=document.querySelector(`.sfb[data-id="${CSS.escape(k)}"]`);if(o)o.click()}},key);await z(150);const ok=await p.evaluate(id=>{const b=document.querySelector(`[data-act=spick][data-id="${CSS.escape(id)}"]`);if(b){b.click();return true}return false},key+':'+val);await z(200);if(!ok)throw new Error('opção não encontrada: '+key+' = '+val)},
 sel:key=>p.evaluate(k=>{const b=document.querySelector(`.sfb[data-id="${CSS.escape(k)}"]`);return b?b.textContent:null},key),
 opts:async key=>{const z=ms=>new Promise(r=>setTimeout(r,ms));await p.evaluate(k=>{const o=document.querySelector(`.sfb[data-id="${CSS.escape(k)}"]`);if(o)o.click()},key);await z(150);const r=await p.evaluate(k=>{const c=document.querySelector(`.sfb[data-id="${CSS.escape(k)}"]`);const d=c&&c.closest('.cb').querySelector('.dd');return d?[...d.querySelectorAll('.ddi')].map(b=>b.textContent+(b.disabled?'!':'')):null},key);await p.evaluate(k=>{const o=document.querySelector(`.sfb[data-id="${CSS.escape(k)}"]`);if(o)o.click()},key);await z(150);return r},
 act:async(a,id,{all=false}={})=>{const ok=await p.evaluate((a,id)=>{const els=[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].filter(e=>e.offsetParent!==null||e.getClientRects().length);const e=els[els.length-1];if(!e)return false;e.click();return true},a,id);await W(250);if(!ok)throw new Error('ação não encontrada: '+a+' '+(id||''));return ok},
 txt:async t=>{const ok=await p.evaluate(t=>{const els=[...document.querySelectorAll('button,a')].filter(b=>(b.offsetParent!==null)&&b.textContent.trim()===t);const b=els[els.length-1];if(b){b.click();return true}return false},t);await W(250);if(!ok)throw new Error('botão não encontrado: '+t);return ok},
 fill:async(sel,v)=>{const ok=await p.evaluate((sel,v)=>{const els=[...document.querySelectorAll(sel)].filter(e=>e.offsetParent!==null);const e=els[els.length-1];if(!e)return false;e.focus();e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return true},sel,v);await W(120);if(!ok)throw new Error('campo não encontrado: '+sel);return ok},
 submit:async sel=>{const ok=await p.evaluate(sel=>{const f=[...document.querySelectorAll(sel)].filter(e=>e.offsetParent!==null).pop();if(!f)return false;f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));return true},sel);await W(300);if(!ok)throw new Error('formulário não encontrado: '+sel);return ok},
 ctrls:()=>p.evaluate(()=>[...document.querySelectorAll('#modal button,#modal input,#modal select,#modal textarea')].filter(e=>e.offsetParent).map(e=>e.tagName+'|'+(e.dataset.act||e.name||e.id||'')+'|'+(e.dataset.id||'')+'|'+(e.textContent||e.placeholder||e.value||'').trim().slice(0,30)).join('\n')),
 days:async n=>{await p.evaluate(n=>{localStorage.setItem('__fkoff',String((+(localStorage.getItem('__fkoff')||0))+n*86400000))},n);await p.reload();await W(600)},
});
