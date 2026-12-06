/* Fotos das janelas sem os textos de ajuda (agora no ⓘ) e dos ⓘ novos.
   Uso: node lint/fotos-sobre.mjs [larguras=390] [janelas=todas] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'390').split(',').map(Number),only=process.argv[3]?process.argv[3].split(','):null;
const S0=JSON.parse(fs.readFileSync(process.env.DADOS||'dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.rvgOff=false;S0.trv={...(S0.trv||{}),off:false};S0.rq={...(S0.rq||{}),on:true};delete S0.qc;delete S0.qa;delete S0.qerr;
const TP=['Crase','Concordância verbal'];
const Q=JSON.stringify(Array.from({length:6},(_,i)=>({numero:i+1,disciplina:'Português',topico:TP[i%2],tipo:i%3?'CE':'ME',enunciado:`Afirmação ${i+1}.`,gabarito:i%3?'C':'A',alternativas:i%3?undefined:{A:'um',B:'dois',C:'três',D:'quatro',E:'cinco'},origem:i%2?'criada':'extraida'})));
const J={
 qed:"ui.qed={id:D.id,nome:'Aulas 01-02',ses:''}",
 qerr:"const m=qErrMk();ui.qerg=current().id;ui.qed={id:m.id,nome:'',ses:''}",
 qimp:"ui.qimp={subj:QAV}",
 qsim:"ui.qcad=null;render();document.querySelector('[data-act=qsim]').click()",
 qdx:"ui.qcad=D.id;ui.qdx={id:D.id,sel:[]}",
 redo:"tab='rev';ui.redo=true",
 rqcfg:"tab='rev';ui.rqcfg=true",
 trvcfg:"tab='rev';ui.trvcfg=true",
 rvadj:"tab='rev';ui.rvadj=true",
 cons:"tab='rev';ui.csd={a:1,b:S.cycle||1,rd:S.set||1,f:'err',acc:false,p:qLim(),sel:{}}",
 cfg:"tab='bk'",
 qzrv:"ui.qcad=D.id"};
const INF={qed:'qed',qerr:'qerr',qimp:'qimp',qsim:'qsim',qdx:'qdx',redo:'redo',cfg:'dados',qzrv:'qzrv'};
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const D=await ev(q=>{const P=qPrev({txt:q}),id=uid(),sb=qSubs().find(z=>qSesL(z.id).length)||current(),ses=(qSesL(sb.id)[0]||{}).k;qcL().push({id,subj:sb.id,nome:'Aulas 01-02',n:6,ce:4,me:2,d:today(),ses});qSave(id,{qs:P.qs});qErrSync();tab='qz';save();render();return {id}},Q);
 for(const [k,js] of Object.entries(J)){if(only&&!only.includes(k))continue;
  await ev((js,D)=>{ui.qed=ui.qimp=ui.qdx=ui.redo=ui.rqcfg=ui.trvcfg=ui.rvadj=ui.csd=ui.info=null;ui.qsim=null;tab='qz';ui.qcad=null;render();new Function('D',js)(D);render();scrollTo(0,0)},js,D);await W(600);
  if(k==='qzrv')await ev(()=>{const e=document.querySelector('.qzrv');e&&e.scrollIntoView({block:'start'})});
  if(k==='cfg')await ev(()=>{const e=document.querySelector('.cfgfm');e&&e.scrollIntoView({block:'start'})});
  await W(300);await p.screenshot({path:`saida/sobre-${k}-${w}.png`});
  const nb=await ev(()=>document.querySelectorAll('#modal .mhinfo .infob, #app .infob').length);console.log(k,w,'ⓘ',nb);
  if(INF[k]){await ev(k=>{ui.info=k;render()},INF[k]);await W(600);const el=await p.$('.infodlg');if(el)await el.screenshot({path:`saida/sobre-${k}-info-${w}.png`});else{console.log('FALHA sem ajuda '+k);bad++}}
 }
 if(errs.length){console.log('FALHA',errs.join(' | '));bad++}
 await b.close();
}
console.log(bad?`${bad} falhas`:'fotos OK');
