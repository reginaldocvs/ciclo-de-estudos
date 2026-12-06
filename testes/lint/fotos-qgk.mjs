/* Fotos dos grupos marcáveis no caderno: 1 sem marca; 2 com dois assuntos marcados (Resolver os marcados); 3 caderno de erros com grupos (sem o Tópico) e um marcado.
   Uso: node lint/fotos-qgk.mjs [larguras=390,320,1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'390,320,1280').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;delete S0.qnow;
const TP=['Crase','Concordância verbal','Regência nominal e verbal','Pontuação'];
const Q=JSON.stringify(Array.from({length:16},(_,i)=>({numero:i+1,disciplina:'Português',topico:TP[i%4],tipo:'CE',enunciado:`Afirmação ${i+1} sobre ${TP[i%4].toLowerCase()}, com um texto comum.`,gabarito:'C'})));
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const top=async n=>{await W(500);await p.screenshot({path:`saida/qgk-${n}-${w}.png`});console.log('foto '+n+' '+w)};
 await ev(q=>{const P=qPrev({txt:q}),id=uid();qcL().push({id,subj:current().id,nome:'Aulas 03-04',n:16,ce:16,me:0,d:today()});qSave(id,{qs:P.qs});S.qa=S.qa||{};S.qa[id]={};P.qs.slice(0,6).forEach((z,i)=>{S.qa[id][z.id]=[{d:today(),r:'C',ok:i%3!==0}]});P.qs.slice(0,8).forEach(z=>{qErr().q[id+'|'+z.id]={m:1,d:today()}});qErrSync();tab='qz';ui.qcad=id;save();render();return id},Q);
 await ev(()=>document.querySelector('.qzsec').scrollIntoView({block:'start'}));await ev(()=>scrollBy(0,-260));await top('1-sem');
 await ev(()=>{[0,2].forEach(i=>{const c=[...document.querySelectorAll('[data-qgk]')];c[i].checked=true;c[i].dispatchEvent(new Event('change',{bubbles:true}))})});await W(200);
 console.log(await ev(()=>document.querySelector('.qzca').textContent.replace(/\s+/g,' ')+' | '+(document.querySelector('.qzgsel')||{}).textContent));
 await ev(()=>document.querySelector('.qzsec').scrollIntoView({block:'start'}));await ev(()=>scrollBy(0,-260));await top('2-marcados');
 await ev(()=>{const m=qErrMk();ui.qerg=current().id;ui.qcad=m.id;ui.qgs=null;render();scrollTo(0,0)});await W(200);
 await ev(()=>{const c=document.querySelector('[data-qgk]');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))});await W(200);
 console.log(await ev(()=>[...document.querySelectorAll('.qzef .lb')].map(e=>e.textContent).join(',')+' | '+document.querySelector('.qzca').textContent.replace(/\s+/g,' ')));
 await top('3-erros');
 const ow=await ev(()=>document.documentElement.scrollWidth>innerWidth);if(ow){console.log('FALHA rolagem para o lado '+w);bad++}
 if(errs.length){console.log('FALHA',errs.join(' | '));bad++}
 await b.close();
}
console.log(bad?`${bad} falhas`:'fotos OK');
