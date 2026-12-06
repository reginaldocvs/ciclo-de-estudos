/* Fotos da linha cinza do Ver questões (assunto · origem) com assunto longo: o ponto some na quebra e a origem desce inteira.
   Uso: node lint/fotos-qdxsep.mjs [larguras=320,390,1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'320,390,1280').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const TP=['Integração dos campos - A palavra por três ângulos','Estilística - Paralelismo e figuras','Crase','Integração dos campos - Outro ângulo'];
const Q=JSON.stringify(Array.from({length:6},(_,i)=>({numero:i+1,disciplina:'Português',topico:TP[i%4],tipo:'CE',enunciado:`Na frase “O livro sumiu da estante”, a palavra “livro” é núcleo do sujeito (${i+1}).`,gabarito:'C',origem:i%2?'criada':'extraida'})));
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 await ev(q=>{const P=qPrev({txt:q}),id=uid();qcL().push({id,subj:current().id,nome:'Aulas',n:6,ce:6,me:0,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;ui.qdx={id,sel:[]};render()},Q);await W(900);
 const r=await ev(()=>[...document.querySelectorAll('.qdxtm')].map(m=>{const S=[...m.children],L=m.getBoundingClientRect().left;return S.slice(1).map(s=>{const r=s.getBoundingClientRect(),prev=S[S.indexOf(s)-1].getBoundingClientRect();const wrapped=r.top>prev.top+2;return {wrapped,ok:!wrapped||r.left<L+2}})}).flat());
 const f=r.filter(z=>!z.ok).length;console.log(w,'quebras',r.filter(z=>z.wrapped).length,'ponto no começo da linha',f);if(f)bad++;
 const el=await p.$('#modal .dlg');await (w>=1000?p:el).screenshot({path:`saida/qdxsep-${w}.png`});
 await ev(()=>document.querySelector('[data-act=sdd][data-id=qdxtp]').click());await W(300);await (w>=1000?p:await p.$('#modal .dlg')).screenshot({path:`saida/qdxtp-1-lista-${w}.png`});
 await ev(()=>document.querySelector('[data-act=spick][data-id="qdxtp:0"]').click());await W(400);console.log('assunto:',await ev(()=>document.querySelectorAll('#modal [data-qdx]').length+' de 6 · '+document.querySelector('#modal .qdxc').textContent));await (w>=1000?p:await p.$('#modal .dlg')).screenshot({path:`saida/qdxtp-2-filtrado-${w}.png`});
 if(errs.length){console.log('FALHA',errs.join(' | '));bad++}
 await b.close();
}
console.log(bad?`${bad} falhas`:'fotos OK');
