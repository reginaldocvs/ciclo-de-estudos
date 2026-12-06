/* Fotos dos blocos da aba Questões que abrem e fecham: 1 como abre (só a disciplina da vez); 2 com outra aberta; 3 a do Avulsos aberta (+ Caderno e + Simulado no pé).
   Uso: node lint/fotos-qzbl.mjs [larguras=390,320,1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'390,320,1280').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const Q=(d,n)=>JSON.stringify(Array.from({length:n},(_,i)=>({numero:i+1,disciplina:d,topico:'Tema',tipo:'CE',enunciado:`Afirmação ${i+1}.`,gabarito:'C'})));
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900,qzall:false});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const top=async n=>{await W(400);await p.screenshot({path:`saida/qzbl-${n}-${w}.png`});console.log('foto '+n+' '+w)};
 const A=await ev(q=>{const L=qSubs(),mk2=(nome,subj)=>{const P=qPrev({txt:q}),id=uid();qcL().push({id,subj,nome,n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});return id};
  ['Aulas 01-03','Aulas 04-06','Aulas 07-09'].forEach(n=>mk2(n,L[0].id));['Aulas 02-04','Aulas 05-06','Aulas 07-08','Aulas 09-10'].forEach(n=>mk2(n,L[1].id));mk2('Prova anterior',QAV);mk2('Assuntos diversos',QAV);
  tab='qz';save();render();scrollTo(0,0);return {a:L[0].id,b:L[1].id,cur:current().id}},Q('X',5));
 const st=()=>ev(()=>[...document.querySelectorAll('.qzs')].map(c=>c.querySelector('.qzh b').textContent+(c.classList.contains('op')?' [aberto: '+[...c.querySelectorAll('.qzr .qzrb')].map(r=>r.querySelector('.snt').textContent).join(', ')+']':'')).join(' | '));
 console.log('inicial',await st());await top('1-inicial');
 await x.act('qzstog',A.b);console.log('abre a outra',await st());await top('2-outra');
 await x.act('qzstog',A.a);await x.act('qzstog',A.b);await x.act('qzstog','_av');console.log('avulsos',await st());await top('3-avulsos');
 const ow=await ev(()=>document.documentElement.scrollWidth>innerWidth);if(ow){console.log('FALHA rolagem para o lado '+w);bad++}
 if(errs.length){console.log('FALHA',errs.join(' | '));bad++}
 await b.close();
}
console.log(bad?`${bad} falhas`:'fotos OK');
