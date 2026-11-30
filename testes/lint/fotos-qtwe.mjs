/* Fotos: "Corrigir também em…" no Editar questão (a mesma questão em outro caderno do plano). Uso: node lint/fotos-qtwe.mjs */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qzp;
for(const w of [390,1280]){
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const r=await ev(()=>{const s=current(),j=JSON.stringify([{numero:1,tipo:'CE',topico:'Associação',enunciado:'As associações só podem ser dissolvidas por decisão judicial.',gabarito:'C',comentario:{por_que_certa:'Art. 5º, XIX.'}}]);
 const mkc=nome=>{const P=qPrev({txt:j}),id=uid();qcL().push({id,subj:s.id,nome,n:1,ce:1,me:0,d:today()});qSave(id,{qs:P.qs});return id};
 const a=mkc('Aulas 8-9 - Base Parte I'),b2=mkc('Base Parte II');tab='qz';ui.qcad=b2;const o=qLoad(b2);qzOpen({cad:b2,ids:o.qs.map(q=>q.id),i:0,res:{},fix:false});qAns('C');ui.qeq={cad:b2,id:ui.qz.ids[0]};render();return {a,b2}});
await W(500);
const el=await p.$('.qeqcw');console.log(w,'caixa:',!!el,await ev(()=>{const e=document.querySelector('.qeqcw');return e?e.innerText+' | marcada='+e.querySelector('input').checked:''}));
if(el){await p.evaluate(e=>e.scrollIntoView({block:'center'}),el);await W(200)}
await p.screenshot({path:`saida/qtwe-${w}.png`});console.log('erros:',errs.join(' | ')||'nenhum');await b.close()}
