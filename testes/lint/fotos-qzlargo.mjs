/* Fotos da aba Questões em tela muito larga (lista | caderno aberto).
   Uso: node lint/fotos-qzlargo.mjs [larguras=2560,1920,1880] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const WS=(process.argv[2]||'2560,1920,1880').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const mkQ=(tps,n,o)=>JSON.stringify(Array.from({length:n},(_,i)=>({numero:i+1,disciplina:'X',topico:tps[i%tps.length],tipo:i%3?'CE':'ME',enunciado:`${o} questão ${i+1} sobre o assunto.`,...(i%3?{gabarito:'C'}:{alternativas:{A:'um',B:'dois',C:'três',D:'quatro'},gabarito:'B'}),nivel:['fácil','médio','difícil'][i%3],origem:i%2?'criada':'extraida'})));
for(const w of WS){const h=w>2000?1340:1080;
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 await ev(J=>{const SB=qSubs(),add=(subj,nome,j)=>{const P=qPrev({txt:j}),id=uid();qcL().push({id,subj,nome,n:P.qs.length,ce:1,me:1,d:today()});qSave(id,{qs:P.qs});return {id,P}};
  const a=add(SB[0].id,'Aulas 01-02',J[0]);add(SB[0].id,'Aulas 03-04',J[1]);add(SB[1].id,'Aula 01',J[2]);add('_av','Prova anterior',J[3]);
  a.P.qs.slice(0,4).forEach((q,i)=>{S.qa=S.qa||{};const A=S.qa[a.id]=S.qa[a.id]||{};A[q.id]=[{d:today(),ok:i%2===0}]});
  tab='qz';ui.qcad=null;save();render()},[mkQ(['Crase - Regra geral','Crase - Casos proibidos','Pontuação'],9,'Aulas 1'),mkQ(['Concordância','Regência - Verbal','Regência - Nominal'],6,'Aulas 3'),mkQ(['Atos administrativos','Poderes'],6,'Adm'),mkQ(['Diversos'],4,'Prova')]);
 await W(300);await p.screenshot({path:`saida/qzlargo-1-lista-${w}.png`});
 const id=await ev(()=>qcL().find(c=>c.nome==='Aulas 01-02').id);await x.act('qopen',id);await W(300);
 await p.screenshot({path:`saida/qzlargo-2-aberto-${w}.png`});
 console.log(w,'divisão',await ev(()=>!!document.querySelector('.qzsplit')),'sem erros',!errs.length,errs.slice(0,2).join(' | '),await ev(()=>document.documentElement.scrollWidth<=innerWidth));
 await b.close()}
