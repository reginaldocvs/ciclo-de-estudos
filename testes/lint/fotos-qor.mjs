/* Fotos do filtro de origem (extraídas e criadas): 1 caderno em Todas; 2 caderno em Extraídas; 3 Montar simulado com a linha Origem;
   4 Editar caderno com a linha do Copiar JSON aberta; 5 caderno de erros com o filtro Origem.
   Uso: node lint/fotos-qor.mjs [larguras=390,320,1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'390,320,1280').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qa;delete S0.qnow;delete S0.qerr;S0.qfim={cad:false};
const TP=['Fonologia','Acentuação gráfica','Classes gramaticais','Morfologia','Sintaxe','Semântica'];
const Q=n=>Array.from({length:n},(_,i)=>({numero:i+1,disciplina:'Português',topico:TP[i%TP.length],tipo:'CE',nivel:'médio',enunciado:`Afirmação ${i+1} sobre ${TP[i%TP.length].toLowerCase()}, para conferir o filtro de origem das questões.`,gabarito:i%2?'E':'C',origem:i%3?'criada':'extraida'}));
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const shot=async(sel,n)=>{await W(350);const el=await p.$(sel);if(!el){console.log('FALHA sem '+sel);bad++;return}await el.screenshot({path:`saida/qor-${n}-${w}.png`});console.log('foto '+n+' '+w)};
 const top=async n=>{await W(350);await p.screenshot({path:`saida/qor-${n}-${w}.png`});console.log('foto '+n+' '+w)};
 const A=await ev(j=>{const s=current(),S2=S.subjects.filter(z=>!z.of&&z.id!==s.id)[0],mk2=(nome,subj,txt)=>{const P=qPrev({txt}),id=uid();qcL().push({id,subj,nome,n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});return id};
  const a=mk2('Aulas 01-06',s.id,j);mk2('Aulas 07-08',S2.id,j.replace(/Português/g,S2.name).replace(/Afirmação/g,'Proposição'));
  const o=qLoad(a);o.qs.slice(0,6).forEach(q=>{qErr().q[a+'|'+q.id]={m:1,d:today()}});qErrSync();
  tab='qz';ui.qcad=a;save();render();scrollTo(0,0);return {a,or:o.qs.map(q=>qOr(q)).join('')}},JSON.stringify(Q(24)));
 console.log('origens',A.or);
 await top('1-todas');
 await x.act('qcor','x');const n2=await ev(()=>[document.querySelector('.qzsh').textContent,(document.querySelector('.qzqn')||{}).textContent]);console.log(JSON.stringify(n2));
 await top('2-extraidas');
 await ev(()=>{ui.qcad=null;ui.qcor=null;render()});await x.act('qsim');await W(250);
 await ev(()=>{document.querySelectorAll('[name=qsn]').forEach(e=>{e.value='4';e.dispatchEvent(new Event('input',{bubbles:true}))})});
 await x.act('qsimor','x');await ev(()=>{const r=[...document.querySelectorAll('.qsimdlg .lb')].find(e=>e.textContent==='Origem');r.scrollIntoView({block:'center'})});
 const n3=await ev(()=>[...document.querySelectorAll('.qsimd')].map(e=>e.textContent).join(' / '));console.log('simulado',n3);
 await shot('.qsimdlg','3-simulado');
 await ev(()=>{ui.qsim=null;render()});
 await ev(a=>{const m=qcM(a);ui.qcad=a;ui.qed={id:a,nome:m.nome,ses:''};render()},A.a);await W(250);
 await ev(()=>document.querySelector('[data-act=qdxgo]').scrollIntoView({block:'center'}));await W(500);await shot('#modal .dlg','4-editar');
 await x.act('qdxgo');await W(500);await shot('#modal .dlg','6-ver');
 await x.act('qdxor','c');await ev(()=>{const L=[...document.querySelectorAll('#modal [data-qdx]')].slice(0,2);L.forEach(c=>c.click())});
 const n6=await ev(()=>[document.querySelector('.qdxc').textContent,[...document.querySelectorAll('.qdxic button')].map(b=>b.getAttribute('aria-label')).join(' / ')]);console.log('ver',JSON.stringify(n6));
 await ev(()=>{const d=document.querySelector('#modal .dlg');d.scrollTop=d.scrollHeight});await W(300);await shot('#modal .dlg','7-criadas');
 await ev(()=>document.querySelector('[data-act=qdxed]').click());await W(900);await top('8-editar-questao');
 /* gabarito pelo Editar questão: a última resposta (C, errada com gabarito E) vira acerto; a questão guarda gf */
 const g1=await ev(()=>{const st=ui.qeq,q=qLoad(st.cad).qs.find(x=>x.id===st.id);S.qa=S.qa||{};(S.qa[st.cad]=S.qa[st.cad]||{})[q.id]=[{d:today(),r:'E',ok:true},{d:today(),r:'C',ok:false}];const r=document.querySelector('.qgab input[value=C]');r.click();const on=document.querySelector('.qgab label.on').textContent;document.querySelector('.qeqdlg form').requestSubmit();const A=S.qa[st.cad][q.id],q2=qLoad(st.cad).qs.find(x=>x.id===st.id);return {g:q.g,on,gf:q2.gf,ok:A.map(a=>a.ok).join(','),toast:(document.querySelector('.toast')||{}).textContent,cad:st.cad,id:st.id,qdx:!!ui.qdx}});
 console.log('gabarito',JSON.stringify(g1));if(!(g1.gf==='C'&&g1.ok==='true,true'&&g1.qdx)){console.log('FALHA gabarito');bad++}
 await ev(g=>{ui.qeq={cad:g.cad,id:g.id};render()},g1);await W(900);await ev(()=>{const e=document.querySelector('.qgab');e.scrollIntoView({block:'center'})});await top('10-gabarito-corrigido');
 await ev(()=>{const j=JSON.stringify([{numero:1,disciplina:'Português',topico:'Sintaxe',tipo:'ME',enunciado:'Assinale a alternativa em que há sujeito oculto.',alternativas:{A:'Choveu muito.',B:'Fomos ao cinema.',C:'Há livros na mesa.',D:'Faz frio.',E:'Vende-se casa.'},gabarito:'B',origem:'criada'}]),P=qPrev({txt:j}),id=uid();qcL().push({id,subj:current().id,nome:'ME',n:1,ce:0,me:1,d:today()});qSave(id,{qs:P.qs});ui.qdx={id,sel:[]};ui.qeq={cad:id,id:P.qs[0].id};render()});await W(900);
 await ev(()=>document.querySelector('.qgab').scrollIntoView({block:'center'}));await top('11-gabarito-me');await ev(()=>{ui.qdx=null;render()});
 /* origem no Resolver: antes de responder não aparece; depois, Extraída/Criada na linha cinza */
 await ev(a=>{ui.qdx=null;ui.qeq=null;ui.qed=null;ui.qcad=a;render();const o=qLoad(a);qzOpen({cad:a,ids:o.qs.map(q=>q.id),i:1,res:{},fix:false,at:1})},A.a);await W(500);
 const o1=await ev(()=>!!document.querySelector('.qzor'));await top('12-resolver-antes');
 await ev(()=>qAns('C'));await W(500);const o2=await ev(()=>(document.querySelector('.qzor')||{}).textContent);await top('13-resolver-depois');
 console.log('resolver',o1,o2);if(o1||!o2){console.log('FALHA origem no Resolver');bad++}
 await ev(()=>{ui.qz=null;render()});
 await ev(()=>{ui.qeq=null;render()});
 await ev(()=>{ui.qeq=null;ui.qdx=null;ui.qed=null;ui.qcad=qErrM().id;render();scrollTo(0,0)});await x.pick('qefo','c');
 await top('5-erros');
 await ev(()=>{const m=qErrM();ui.qed={id:m.id,nome:m.nome,ses:''};render()});await W(250);await x.act('qdxgo');await W(300);
 await ev(()=>{[...document.querySelectorAll('#modal [data-qdx]')].slice(0,2).forEach(c=>c.click());const d=document.querySelector('#modal .dlg');d.scrollTop=d.scrollHeight});await W(400);await shot('#modal .dlg','9-erros-ver');
 const n9=await ev(()=>[...document.querySelectorAll('.qdxic button')].map(b=>b.getAttribute('aria-label')).join(' / '));console.log('erros',n9);
 await x.act('qdxout');const r9=await ev(()=>[qLoad(qErrM().id).qs.length,(document.querySelector('#undo')||document.querySelector('.toast')||{}).textContent]);console.log('tirar',JSON.stringify(r9));
 const ow=await ev(()=>document.documentElement.scrollWidth>innerWidth);if(ow){console.log('FALHA rolagem para o lado '+w);bad++}
 if(errs.length){console.log('FALHA',errs.join(' | '));bad++}
 await b.close();
}
console.log(bad?`${bad} falhas`:'fotos OK');
