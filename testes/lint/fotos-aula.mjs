/* Fotos do campo aula: filtro no caderno (fechado, aberto e com uma aula), questão antes e depois de responder, Ver questões e a prévia do Acrescentar.
   Uso: node lint/fotos-aula.mjs [larguras=1280,390,320] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'1280,390,320').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const AU=['Aula 10 - Verbo e locução verbal (Bloco 10)','Aula 02 - Classes Gramaticais (Bloco 2)','Aula 04 - Classes Gramaticais (Bloco 4)'];
const TP=['Artigo - Definição','Adjetivo - Predicativo do sujeito','Artigo - Substantivação','Verbo - Locução verbal'];
const L=Array.from({length:36},(_,i)=>({numero:i+1,disciplina:'Português',topico:TP[i%4],aula:AU[i%3],tipo:'CE',nivel:'médio',enunciado:`Na frase “O livro sumiu da estante”, a palavra “livro” é núcleo do sujeito, e não do predicado (${i+1}).`,gabarito:'C',origem:i%3===0||i%2?'criada':'extraida',comentario:{por_que_certa:'O núcleo do sujeito é o substantivo “livro”; “sumiu” é o verbo.'}}));
const J=JSON.stringify(L),J0=JSON.stringify(L.map(({aula,...q})=>q));let bad=0;const ok=(w,n,v)=>{console.log(w,v?'ok':'FALHA',n);if(!v)bad++};
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p),ev=(f,...a)=>x.ev(f,...a);
 const foto=async n=>{const l=await ev(()=>document.documentElement.scrollWidth<=innerWidth);ok(w,n+': sem rolagem para o lado',l);await p.screenshot({path:`saida/aula-${n}-${w}.png`})};
 /* caderno antigo, importado sem aula; o mesmo bloco, agora com a aula, preenche */
 await ev(q=>{const P=qPrev({txt:q}),id=uid();qcL().push({id,subj:current().id,nome:'Aulas 02-10',n:36,ce:36,me:0,d:today()});qSave(id,{qs:P.qs});S.qa={[id]:{[P.qs[0].id]:[{d:today(),r:'E',ok:false}]}};tab='qz';ui.qcad=id;window.__c=id;save();render()},J0);await W(500);
 ok(w,'sem aula, sem filtro',await x.sel('qcau')===null);
 await ev(q=>{ui.qimp={cad:__c,bl:[{id:uid(),txt:q}],bi:0};render()},J);await W(400);await ev(()=>{const e=document.querySelector('#modal #qzpv');e.scrollIntoView({block:'center'})});await W(200);await foto('1-preencher');
 await x.submit('#modal form[data-f=qimp]');
 const f=await ev(()=>{const o=qLoad(__c);return {n:o.qs.length,a:o.qs.filter(q=>q.au).length,ex:qExport(__c)[0].aula,rs:Object.keys(S.qa[__c]).length}});ok(w,'preenche sem repetir nem mexer nas respostas '+JSON.stringify(f),f.n===36&&f.a===36&&f.ex===AU[0]&&f.rs===1);
 await W(4500);await foto('2-caderno');
 const o=await x.opts('qcau');ok(w,'opções '+JSON.stringify(o),JSON.stringify(o)===JSON.stringify(w>860?['Todas as aulas',...[1,2,0].map(i=>AU[i]+' (12)')]:['Todas as aulas','Aula 02 (12)','Aula 04 (12)','Aula 10 (12)']));
 await ev(()=>document.querySelector('.sfb[data-id=qcau]').click());await W(300);await foto('3-aberto');await ev(()=>document.querySelector('.sfb[data-id=qcau]').click());
 await x.pick('qcau','aula 4');await foto('4-aula04');{const c=await ev(()=>{const b=document.querySelector('.sfb[data-id=qcau]');return [b.textContent,b.title]});ok(w,'campo curto e dica do mouse '+JSON.stringify(c),c[0]==='Aula 04 (12)'&&c[1]===(w>860?AU[2]:'Aula'))}
 ok(w,'só a Aula 04',await ev(()=>{const L=qCadQs(__c);return L.length===12&&L.every(q=>q.au.startsWith('Aula 04 - '))}));
 await x.act('qcor','x');ok(w,'aula e origem juntas '+await ev(()=>qCadQs(__c).length),await ev(()=>qCadQs(__c).length===6&&qCadQs(__c).every(q=>q.or==='x')));await x.act('qcor','all');
 await ev(()=>document.querySelector('[data-act=qall]').click());await W(500);
 ok(w,'bateria só da aula, sem mostrar antes',await ev(()=>ui.qz.ids.length===12&&!document.querySelector('.qzau')));
 await ev(()=>{const z=ui.qz;const o=qLoad(z.cad),q=o.qs.find(x=>x.id===z.ids[z.i]);qAns(qGab(q))});await W(700);await ev(()=>{document.querySelector('.qzd').scrollTop=0});await W(200);
 ok(w,'nome completo depois de responder',await ev(()=>document.querySelector('.qzau').textContent)===AU[2]);await foto('5-respondida');
 await ev(()=>{ui.qz=null;ui.qdx={id:__c,sel:[]};render()});await W(500);await x.pick('qdxau','aula 4');await W(200);await foto('6-verquestoes');
 ok(w,'Ver questões filtra',await ev(()=>qDxVis().length===12));
 ok(w,'sem erro na página '+errs.join('|'),!errs.length);await b.close();
}
console.log(bad?`${bad} falhas`:'fotos OK');
