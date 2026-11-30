/* Fotos: avisos na prévia da importação (comentário com reticências; questão que já está em outro caderno). Uso: node lint/fotos-qpvw.mjs */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qzp;
for(const w of [390,1280]){
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
await ev(()=>{const s=current(),j=JSON.stringify([{numero:1,tipo:'CE',topico:'Associação',enunciado:'As associações só podem ser dissolvidas por decisão judicial.',gabarito:'C'}]),P=qPrev({txt:j}),id=uid();qcL().push({id,subj:s.id,nome:'Aulas 8-9 - Base Parte I',n:1,ce:1,me:0,d:today()});qSave(id,{qs:P.qs});tab='qz';
 const J=[{numero:1,tipo:'CE',topico:'Associação',enunciado:'As associações só podem ser dissolvidas por decisão judicial.',gabarito:'C'},
  {numero:2,tipo:'CE',topico:'Nacionalidade',enunciado:'O brasileiro nato pode ser extraditado.',gabarito:'E',comentario:{comentario_do_arquivo:'O Brasil adota o critério territorial como regra... No critério territorial, quem aqui nascer será nato.\nErrado.'}},
  {numero:3,tipo:'CE',topico:'Associação',enunciado:'A criação de associações depende de autorização.',gabarito:'E',comentario:{comentario_do_arquivo:'Art. 5º [...] XVIII – a criação de associações independe de autorização.\nErrado.'}}];
 ui.qimp={subj:s.id,cad:null,ses:'',nome:'Base Parte II',txt:JSON.stringify(J,null,1)};render()});
await W(500);
const t=await ev(()=>document.querySelector('.qzpv').innerText);console.log(w,JSON.stringify(t));
const el=await p.$('.qzpv');await p.evaluate(e=>e.scrollIntoView({block:'center'}),el);await W(200);
await p.screenshot({path:`saida/qpvw-${w}.png`});
console.log('erros:',errs.join(' | ')||'nenhum');await b.close()}
