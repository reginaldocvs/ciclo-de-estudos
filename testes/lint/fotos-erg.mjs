/* Fotos do caderno de erros por disciplina: 1 lista da aba Questões (uma linha de erros em cada disciplina, mesmo vazia);
   2 caderno de erros visto por uma disciplina; 3 visto pelos Avulsos; 4 configurar; 5a Montar simulado com os cadernos avulsos; 5 com Só do caderno de erros; 6 consolidação.
   Uso: node lint/fotos-erg.mjs [larguras=390,320,1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'390,320,1280').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qnow;delete S0.qerr;delete S0.rv;S0.qfim={cad:false};
const TP=['Fonologia','Acentuação gráfica','Classes gramaticais','Sintaxe'];
const Q=(d,n)=>Array.from({length:n},(_,i)=>({numero:i+1,disciplina:d,topico:TP[i%TP.length],tipo:'CE',nivel:'médio',enunciado:`Afirmação ${i+1} de ${d}, para conferir o caderno de erros por disciplina.`,gabarito:i%2?'E':'C'}));
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const shot=async(sel,n)=>{await W(450);const el=await p.$(sel);if(!el){console.log('FALHA sem '+sel);bad++;return}await el.screenshot({path:`saida/erg-${n}-${w}.png`});console.log('foto '+n+' '+w)};
 const top=async n=>{await W(400);await p.screenshot({path:`saida/erg-${n}-${w}.png`});console.log('foto '+n+' '+w)};
 const A=await ev((QA,QB,QC)=>{const L=S.subjects.filter(z=>!z.of),s1=L[0],s2=L[1],mk2=(nome,subj,j,d)=>{const P=qPrev({txt:j}),id=uid();qcL().push({id,subj,nome,n:P.qs.length,ce:P.qs.length,me:0,d});qSave(id,{qs:P.qs});return id};
  const a=mk2('Aulas 01-06',s1.id,QA,'2026-11-20'),b2=mk2('Aulas 07-08',s1.id,QA,'2026-11-28'),c=mk2('Prova anterior',QAV,QC,'2026-11-25');mk2('Simulado da banca 2025',QAV,QC.replace(/Afirmação/g,'Proposição'),'2026-11-30');mk2('Assuntos diversos',QAV,QC.replace(/Afirmação/g,'Enunciado'),'2026-11-10');
  [[a,4],[b2,2],[c,3]].forEach(([id,n])=>qLoad(id).qs.slice(0,n).forEach(q=>{qErr().q[id+'|'+q.id]={m:1,d:today()}}));qErrSync();
  tab='qz';ui.qcad=null;save();render();scrollTo(0,0);return {s1:s1.id,s2:s2.id,nm1:s1.name,nm2:s2.name}},JSON.stringify(Q('Português',12)),'',JSON.stringify(Q('Atualidades',8)));
 console.log(JSON.stringify(A));
 const rows=await ev(()=>[...document.querySelectorAll('.qzs')].map(c=>c.querySelector('.qzh b').textContent+': '+[...c.querySelectorAll('.qzr')].map(r=>r.querySelector('.qzrb').textContent.replace(/\s+/g,' ').trim()).join(' | ')));console.log(rows.join('\n'));
 await top('1-lista');
 if(w>=1000){await ev(()=>scrollTo(0,document.body.scrollHeight));await top('1b-lista-fim')}
 await ev(s=>{document.querySelector(`[data-act=qerrgo][data-id="${s}"]`).click()},A.s1);await W(300);
 const v2=await ev(()=>[document.querySelector('.qzcm').textContent,document.querySelectorAll('.qzq').length,!!document.querySelector('[name=qeft],[data-dd=qeft],#sp-qeft')||document.querySelector('.qzef').textContent]);console.log('erros disc',JSON.stringify(v2));
 await top('2-erros-disciplina');
 await ev(()=>{document.querySelector('[data-act=qback]').click()});await W(200);
 await ev(()=>{document.querySelector(`[data-act=qerrgo][data-id="${QAV}"]`).click()});await W(300);
 const v3=await ev(()=>[document.querySelector('.qzcm').textContent,document.querySelectorAll('.qzq').length]);console.log('erros avulsos',JSON.stringify(v3));
 await top('3-erros-avulsos');
 await ev(()=>{document.querySelector('[data-act=qback]').click()});await W(200);
 await ev(s=>{document.querySelector(`[data-act=qerrgo][data-id="${s}"]`).click()},A.s2);await W(300);await top('3b-erros-vazio');
 await ev(()=>{document.querySelector('[data-act=qback]').click()});await W(200);
 await ev(s=>{document.querySelector(`[data-act=qerred][data-id="${s}"]`).click()},A.s1);await W(500);await shot('#modal .dlg','4-configurar');
 await ev(()=>{ui.qed=null;render()});
 await x.act('qsim');await W(300);await x.act('qsimavo');await W(200);
 const a5=await ev(()=>{const c=document.querySelectorAll('[data-act=qsimax]');c[1].click();return [...document.querySelectorAll('.qsimr')].map(e=>e.textContent.replace(/\s+/g,' ').trim()).join(' / ')+' | '+document.querySelector('.qsimavt').textContent});console.log('avulsos',a5);
 await ev(()=>{document.querySelector('.qsimav').scrollIntoView({block:'center'})});await shot('#modal .dlg','5a-avulsos');
 await x.act('qsimer');await W(200);
 const n5=await ev(()=>[...document.querySelectorAll('.qsimr')].map(e=>e.textContent.replace(/\s+/g,' ').trim()).join(' / '));console.log('simulado',n5);
 await ev(()=>{const e=document.querySelector('.qsimer');e.scrollIntoView({block:'center'})});await shot('#modal .dlg','5-simulado');
 await ev(()=>{ui.qsim=null;tab='rev';render()});await ev(()=>{ui.csd={a:1,b:S.cycle||1,rd:S.set||1,f:'err',acc:false,p:qLim(),sel:{}};render()});await W(500);
 await ev(()=>{const e=document.querySelector('.csf');e&&e.scrollIntoView({block:'center'})});await shot('#modal .dlg','6-consolidacao');
 const ow=await ev(()=>document.documentElement.scrollWidth>innerWidth);if(ow){console.log('FALHA rolagem para o lado '+w);bad++}
 if(errs.length){console.log('FALHA',errs.join(' | '));bad++}
 await b.close();
}
console.log(bad?`${bad} falhas`:'fotos OK');
