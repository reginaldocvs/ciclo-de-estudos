/* Fotos dos ícones do Ver questões: 1 sem marcadas; 2 com 2 marcadas (copiar e excluir); 3 com todas (excluir em vermelho, aviso); 4 no caderno de erros (tirar).
   Uso: node lint/fotos-qdxic.mjs [larguras=390,320,1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'390,320,1280').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const Q=JSON.stringify(Array.from({length:8},(_,i)=>({numero:i+1,disciplina:'Português',topico:['Crase','Sintaxe'][i%2],tipo:'CE',enunciado:`Afirmação ${i+1} sobre o assunto, com um texto de tamanho comum para ver a linha.`,gabarito:'C',origem:i%2?'criada':'extraida'})));
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const shot=async n=>{await W(900);const el=await p.$('#modal .dlg');await (w>=1000?p:el).screenshot({path:`saida/qdxic-${n}-${w}.png`});console.log('foto '+n+' '+w)};
 const id=await ev(q=>{const P=qPrev({txt:q}),id=uid();qcL().push({id,subj:current().id,nome:'Aulas 01-02',n:8,ce:8,me:0,d:today()});qSave(id,{qs:P.qs});P.qs.slice(0,3).forEach(z=>{qErr().q[id+'|'+z.id]={m:1,d:today()}});qErrSync();tab='qz';ui.qcad=id;ui.qdx={id,sel:[]};render();return id},Q);
 await shot('1-sem');
 await ev(()=>{[...document.querySelectorAll('#modal [data-qdx]')].slice(0,2).forEach(c=>c.click())});await shot('2-marcadas');
 await ev(()=>document.querySelector('#modal [data-qdxall]').click());await shot('3-todas');
 await ev(()=>{const m=qErrM();ui.qcad=m.id;ui.qerg=current().id;ui.qdx={id:m.id,sel:[]};render()});await ev(()=>{[...document.querySelectorAll('#modal [data-qdx]')].slice(0,2).forEach(c=>c.click())});await shot('4-erros');
 if(errs.length){console.log('FALHA',errs.join(' | '));bad++}
 await b.close();
}
console.log(bad?`${bad} falhas`:'fotos OK');
