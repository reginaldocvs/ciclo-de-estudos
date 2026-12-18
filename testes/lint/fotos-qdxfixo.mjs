/* Fotos da faixa fixa do Ver questões (assunto, origem, Marcar todas e a contagem): no alto e depois de rolar a lista.
   Uso: node lint/fotos-qdxfixo.mjs [larguras=1280,390,360] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'1280,390,360').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const TP=['Fonologia - Letra e fonema','Acentuação gráfica - Tonicidade','Classes gramaticais - As dez classes','Morfologia - Morfema'];
const Q=JSON.stringify(Array.from({length:40},(_,i)=>({numero:i+1,disciplina:'Português',topico:TP[i%4],tipo:'CE',enunciado:`Na frase “O livro sumiu da estante”, a palavra “livro” é núcleo do sujeito, e não do predicado (${i+1}).`,gabarito:'C',origem:i%2?'criada':'extraida'})));
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 await ev(q=>{const P=qPrev({txt:q}),id=uid();qcL().push({id,subj:current().id,nome:'Aulas',n:40,ce:40,me:0,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;ui.qdx={id,sel:[]};render()},Q);await W(900);
 await p.screenshot({path:`saida/qdxfixo-1-alto-${w}.png`});
 await ev(()=>{document.querySelector('#modal .qdxdlg').scrollTop=1500});await W(300);
 await ev(()=>{[...document.querySelectorAll('#modal [data-qdx]')].slice(10,13).forEach(i=>i.click())});await W(300);
 const r=await ev(()=>{const d=document.querySelector('#modal .qdxdlg'),h=d.querySelector('.qdxhd').getBoundingClientRect(),c=d.querySelector('.chead').getBoundingClientRect();return {cola:Math.abs(h.top-c.bottom)<2,cont:d.querySelector('.qdxc').textContent,lado:document.documentElement.scrollWidth<=innerWidth}});
 console.log(w,JSON.stringify(r));if(!r.cola)bad++;
 await p.screenshot({path:`saida/qdxfixo-2-rolado-${w}.png`});
 await ev(()=>document.querySelector('[data-act=qdxor][data-id=c]').click());await W(400);
 const t=await ev(()=>document.querySelector('#modal .qdxdlg').scrollTop);console.log(w,'troca de origem volta ao topo',t===0);if(t)bad++;
 if(errs.length){console.log('FALHA',errs.join(' | '));bad++}
 await b.close();
}
console.log(bad?`${bad} falhas`:'fotos OK');
