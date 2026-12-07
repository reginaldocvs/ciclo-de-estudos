/* Fotos do Banco de questões: subassuntos recolhidos (fechado, aberto com um desmarcado, fechado com "N de M subassuntos").
   Uso: node lint/fotos-recolher.mjs [larguras=390,320,1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const WS=(process.argv[2]||'390,320,1280').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const mkQ=(tps,n,o)=>JSON.stringify(Array.from({length:n},(_,i)=>({numero:i+1,disciplina:'X',topico:tps[i%tps.length],tipo:i%3?'CE':'ME',enunciado:`${o} questão ${i+1} sobre o assunto.`,...(i%3?{gabarito:'C'}:{alternativas:{A:'um',B:'dois',C:'três',D:'quatro'},gabarito:'B'}),nivel:['fácil','médio','difícil'][i%3],origem:i%2?'criada':'extraida'})));
for(const w of WS){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 await ev(J=>{const SB=qSubs(),add=(subj,nome,j)=>{const P=qPrev({txt:j}),id=uid();qcL().push({id,subj,nome,n:P.qs.length,ce:1,me:1,d:today()});qSave(id,{qs:P.qs});return {id,P}};
  const a=add(SB[0].id,'Aulas 01-02',J[0]);add(SB[0].id,'Aulas 03-04',J[1]);add(SB[1].id,'Aula 01',J[2]);add('_av','Prova anterior',J[3]);
  a.P.qs.slice(0,4).forEach((q,i)=>{S.qa=S.qa||{};const A=S.qa[a.id]=S.qa[a.id]||{};A[q.id]=[{d:today(),ok:i%2===0}]});
  tab='qz';ui.qcad=null;save();render()},[mkQ(['Crase - Regra geral','Crase - Casos proibidos','Pontuação'],9,'Aulas 1'),mkQ(['Concordância','Regência - Verbal','Regência - Nominal'],6,'Aulas 3'),mkQ(['Atos administrativos','Poderes'],6,'Adm'),mkQ(['Diversos'],4,'Prova')]);
 await W(300);await x.act('qsim');await W(300);
 const shot=async n=>{const d=await p.$('.qsimdlg');await ev(()=>{const d=document.querySelector('.qsimdlg');d.style.maxHeight='none'});await W(100);const r=await ev(()=>{const d=document.querySelector('.qsimdlg');return d.scrollHeight});await p.setViewport({width:w,height:Math.max(w<500?844:900,r+80),deviceScaleFactor:1});await W(250);await p.screenshot({path:`saida/recolher-${n}-${w}.png`});await p.setViewport({width:w,height:w<500?844:900,deviceScaleFactor:1});await W(150)};
 const g=await ev(()=>qSubs()[0].id);await x.act('qsimavo',g);await W(200);
 await shot('1-fechado');
 const k=await ev(()=>document.querySelector('.qsimdlg [data-act=qsimto]').dataset.id);await x.act('qsimto',k);await W(200);
 await ev(()=>{const i=document.querySelector('.qsimdlg .qsimsub input');i.click()});await W(250);
 await shot('2-aberto');
 await x.act('qsimto',k);await W(200);await shot('3-parcial');
 console.log(w,JSON.stringify(await ev(()=>[...document.querySelectorAll('.qsimdlg .qsimtr')].map(r=>r.textContent.trim()))));
 console.log(w,'sem erros',!errs.length,errs.slice(0,2).join(' | '),await ev(()=>document.documentElement.scrollWidth<=innerWidth));
 await b.close()}
