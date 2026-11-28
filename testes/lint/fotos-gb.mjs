/* Fotos das etapas 4 e 5: questões do caderno na revisão por grupo e na revisão de bloco. Uso: node lint/fotos-gb.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);const J=(n,t)=>JSON.stringify(Array.from({length:n},(_,i)=>({numero:i+1,disciplina:'X',topico:i%2?'Assunto B':'Assunto A',tipo:'CE',enunciado:t+' '+(i+1)+'.',gabarito:'C'})));
/* revisão por grupo */
{const S0=JSON.parse(fs.readFileSync('dados/rico.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.rvf=null;delete S0.qnow;S0.qfim={rv:false,cad:false};
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 await ev(()=>document.querySelector('nav [data-tab=rev]').click());await W(300);
 const g=await ev(()=>rgInfo().list.find(o=>o.st==='disponivel').g.id);await x.act('rvstart',g);await W(400);
 const r=await ev(j=>{const s=actives().find(s=>!gDone(s)),bid=s.of||s.id,G=grp(bid),L=CS().filter(x=>G.includes(x.subj)&&!x.review&&inSrc(x));if(!L.length)return {err:'sem sessão'};const k=L[0].ses||L[0].id,P=qPrev({txt:j}),id=uid();qcL().push({id,subj:bid,ses:k,nome:'Caderno do grupo',n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});S.sel.subj=s.id;save();render();return {s:nm(s),u:rvqUnits(bid).length}},J(12,'Grupo'));
 console.log('grupo:',JSON.stringify(r));await W(300);await ev(()=>{const e=document.querySelector('.rvqcard');e&&e.scrollIntoView({block:'start'})});await W(200);await p.screenshot({path:`saida/gb-grupo-${w}.png`});
 console.log(await ev(()=>(document.querySelector('.rvqcard')||{}).innerText||'sem cartão'));console.log(errs.length?'ERROS '+errs.join(' | '):'sem erros');await b.close()}
/* revisão de bloco */
{const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qnow;S0.qfim={rv:false,cad:false};
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const r=await ev(j=>{S.blk=[{id:'m1',pos:1}];const s=inCycle()[0];S.sel.subj=s.id;S.sel.groups=[{id:'g1',nt:'Crase e regência',rows:[{id:'r1',kind:'aula',name:'Aula de crase',link:''}]}];addSession(s.goal);
  const k=S.sessions[S.sessions.length-1].ses,P=qPrev({txt:j}),id=uid();qcL().push({id,subj:s.of||s.id,ses:k,nome:'Caderno de crase',n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});
  const b=blkCur();ui.bko=blkKey(b).replace(':','.')+'|'+(s.of||s.id);tab='ciclo';save();render();return {sid:s.of||s.id,cid:id,u:bkQ(b,s.of||s.id).map(u=>u.ids.length)}},J(10,'Bloco'));
 console.log('bloco:',JSON.stringify(r));await W(300);await ev(()=>{const e=document.querySelector('.blkc');e&&e.scrollIntoView({block:'start'})});await W(200);await p.screenshot({path:`saida/gb-bloco-${w}.png`});
 await ev(()=>document.querySelector('.bkqcad .qnb').click());await W(300);await ev(()=>document.querySelector('.qndlg [data-act=qnw][data-d="-1"]').click());await W(120);await p.screenshot({path:`saida/gb-bloco-janela-${w}.png`});await ev(()=>document.querySelector('.qndlg [data-act=qnok]').click());await W(250);
 await ev(()=>document.querySelector('.bkqcad [data-act=bkqgo]').click());await W(300);await ev(()=>{const z=ui.qz;z.ids.forEach((id,n)=>z.res[id]={ok:n%4!==0});z.i=z.ids.length-1;z.done=true;bkqFin();ui.qz=null;render()});await W(300);
 await ev(sid=>document.querySelector(`[data-act=bkreg][data-id="${sid}"]`).click(),r.sid);await W(400);await p.screenshot({path:`saida/gb-bloco-registrar-${w}.png`});
 await x.submit('#modal form[data-f=bkreg]');await W(400);await ev(()=>{const e=document.querySelector('.blkc');e&&e.scrollIntoView({block:'start'})});await W(200);await p.screenshot({path:`saida/gb-bloco-depois-${w}.png`});
 console.log(JSON.stringify(await ev(()=>S.sessions.filter(x=>x.qtipo==='b').map(x=>({ac:x.ac,tq:x.tq,rid:String(x.rid).slice(0,3)})))));
 console.log(errs.length?'ERROS '+errs.join(' | '):'sem erros');await b.close()}
