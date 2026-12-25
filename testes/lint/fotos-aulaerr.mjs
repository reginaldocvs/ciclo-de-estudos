/* Fotos do filtro de aula no caderno de erros: a lista aberta, uma aula escolhida e a disciplina trocada.
   Uso: node lint/fotos-aulaerr.mjs [larguras=1280,390,320] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'1280,390,320').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const AU=['Aula 10 - Verbo (Bloco 10)','Aula 02 - Classes Gramaticais (Bloco 2)','Aula 04 - Classes Gramaticais (Bloco 4)'],TP=['Artigo - Definição','Adjetivo - Predicativo do sujeito'];
const J=JSON.stringify(Array.from({length:18},(_,i)=>({numero:i+1,disciplina:'Português',topico:TP[i%2],aula:AU[i%3],tipo:'CE',nivel:i%2?'médio':'fácil',enunciado:`Na frase “O livro sumiu da estante”, a palavra “livro” é núcleo do sujeito (${i+1}).`,gabarito:'C',origem:i%2?'criada':'extraida'})));
let bad=0;
await Promise.all(ws.map(async w=>{const ok=(n,v)=>{console.log(w,v?'ok':'FALHA',n);if(!v)bad++};
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p),ev=(f,...a)=>x.ev(f,...a);
 const foto=async n=>{ok(n+': sem rolagem para o lado',await ev(()=>document.documentElement.scrollWidth<=innerWidth));await p.screenshot({path:`saida/aulaerr-${n}-${w}.png`})};
 await ev(q=>{const T=S.subjects.filter(s=>!s.of&&!gone(s)).slice(0,2);window.__s=T.map(s=>s.id);T.forEach((s,k)=>{const P=qPrev({txt:q}),id=uid();if(k)P.qs.forEach(z=>z.au='Aula 04 - Outra matéria');qcL().push({id,subj:s.id,nome:'Caderno '+(k+1),n:18,ce:18,me:0,d:today()});qSave(id,{qs:P.qs});P.qs.slice(0,k?4:12).forEach(z=>qErrTog(id,z))});qErrSync();tab='qz';save();render()},J);await W(300);
 const abre=i=>ev(i=>{const e=document.createElement('button');e.dataset.act='qerrgo';e.dataset.id=__s[i];document.body.appendChild(e);e.click();e.remove()},i).then(()=>W(400));
 await abre(0);const o=await x.opts('qefa');ok('opções '+JSON.stringify(o),JSON.stringify(o)===JSON.stringify(w>860?['Todas as aulas',...[1,2,0].map(i=>AU[i]+' (4)')]:['Todas as aulas','Aula 02 (4)','Aula 04 (4)','Aula 10 (4)']));
 await ev(()=>document.querySelector('.sfb[data-id=qefa]').click());await W(300);await foto('1-aberto');await ev(()=>document.querySelector('.sfb[data-id=qefa]').click());
 await x.pick('qefa','aula 4');const n=()=>ev(()=>{const L=qCadQs(ui.qcad);return [L.length,new Set(L.map(q=>q.ss+q.au)).size].join()});ok('só a Aula 04 da disciplina '+await n(),await n()==='4,1');await foto('2-aula04');{const c=await ev(()=>{const b=document.querySelector('.sfb[data-id=qefa]');return [b.textContent,b.title]});ok('campo curto e dica do mouse '+JSON.stringify(c),c[0]==='Aula 04 (4)'&&c[1]===(w>860?AU[2]:'Aula'))}
 await x.pick('qefo','x');ok('junto com a origem '+await n(),await n()==='2,1');
 await x.act('qefx');ok('Limpar filtros',await n()==='12,3');
 await x.pick('qefa','aula 4');await abre(1);ok('outra disciplina, com uma aula só: sem o filtro e sem esconder nada',await x.sel('qefa')===null&&await n()==='4,1');
 ok('sem erro na página '+errs.join('|'),!errs.length);await b.close()}));
console.log(bad?`${bad} falhas`:'fotos OK');
