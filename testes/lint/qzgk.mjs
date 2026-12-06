/* Grupos marcáveis no caderno (desde 06/12):
   - cada grupo de assunto tem uma caixa (só com 2+ grupos); com algum marcado, o botão vira "Resolver os marcados" e o número e o Só as erradas contam só os marcados;
   - "N de M marcados" com Desmarcar; a marca some ao sair do caderno;
   - Resolver os marcados e Só as erradas abrem a bateria só com as questões dos grupos marcados;
   - o cabeçalho do grupo mostra as certas (✓ verde) e as erradas (✗ vermelho) da última vez, cada uma só quando há;
   - caderno de erros: sem o filtro Tópico; as caixas fazem esse papel;
   - a caixa fica na linha do nome; sem rolagem para o lado.
   Uso: node lint/qzgk.mjs [largura=320] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||320);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.paused={};delete S0.qc;delete S0.qa;delete S0.qerr;delete S0.qnow;delete S0.qzp;S0.qfim={cad:false};
const TP=['Crase','Concordância verbal','Regência nominal e verbal','Pontuação'];
const Q=JSON.stringify(Array.from({length:16},(_,i)=>({numero:i+1,disciplina:'Português',topico:TP[i%4],tipo:'CE',enunciado:`Afirmação ${i+1}.`,gabarito:'C'})));
const Q1=JSON.stringify(Array.from({length:3},(_,i)=>({numero:i+1,disciplina:'Português',topico:'Crase',tipo:'CE',enunciado:`Outra ${i+1}.`,gabarito:'C'})));
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const D=await ev(([q,q1])=>{const mk2=(nome,j)=>{const P=qPrev({txt:j}),id=uid();qcL().push({id,subj:current().id,nome,n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});return id};
 const id=mk2('Aulas 03-04',q),one=mk2('Só crase',q1),qs=qLoad(id).qs;S.qa=S.qa||{};S.qa[id]={};qs.slice(0,6).forEach((z,i)=>{S.qa[id][z.id]=[{d:today(),r:'C',ok:i%3!==0}]});
 qs.slice(0,8).forEach(z=>{qErr().q[id+'|'+z.id]={m:1,d:today()}});qErrSync();tab='qz';ui.qcad=id;save();render();return {id,one,tp:Object.fromEntries(qs.map(z=>[z.id,z.tp]))}},[Q,Q1]);
await W(300);
const mark=lb=>ev(lb=>{const c=[...document.querySelectorAll('[data-qgk]')].find(e=>e.getAttribute('aria-label')==='Marcar '+lb);c.click()},lb).then(()=>W(200));
const row=()=>ev(()=>({b:document.querySelector('.qzca .btn').textContent,n:(document.querySelector('.qzca .qzqn')||{}).textContent||'',w:(document.querySelector('[data-act=qwrong]')||{}).textContent||'',sel:(document.querySelector('.qzgsel>span')||{}).textContent||''}));
let r=await ev(()=>[...document.querySelectorAll('.qzg')].map(g=>[!!g.querySelector('[data-qgk]'),g.querySelector('.qzgn').textContent.replace(/\s+/g,' ').trim()]));
ok(r.length===4&&r.every(z=>z[0]),'4 grupos, cada um com a caixa');
ok(r.map(z=>z[1]).join('|')==='4 · 1 ✓ · 1 ✗|4 · 2 ✓|4 · 1 ✓|4 · 1 ✗','cabeçalho: certas e erradas, cada uma só quando há '+r.map(z=>z[1]).join('|'));
ok(await ev(()=>{const k=document.querySelector('.qzgk'),e=document.querySelector('.qzgw');return getComputedStyle(k).color!==getComputedStyle(e).color&&getComputedStyle(k).color===getComputedStyle(document.querySelector('.qzst.ok')||k).color}),'✓ verde (a cor do acerto), ✗ vermelho');
r=await row();ok(/Resolver/.test(r.b)&&!/marcados/.test(r.b)&&/^16 questões/.test(r.n)&&r.w==='Só as erradas (2)'&&!r.sel,'sem marca: Resolver tudo, 16 questões, Só as erradas (2) '+JSON.stringify(r));
await mark('Crase');await mark('Regência nominal e verbal');
r=await row();ok(r.b==='Resolver os marcados'&&/^8 questões/.test(r.n)&&r.w==='Só as erradas (1)'&&r.sel==='2 de 4 marcados','dois marcados: Resolver os marcados, 8 questões, Só as erradas (1), "2 de 4 marcados" '+JSON.stringify(r));
L:{const l=await ev(()=>{const g=document.querySelector('.qzg'),c=g.querySelector('.qzgck').getBoundingClientRect(),t=g.querySelector('.qzgt .snt').getBoundingClientRect();return {mid:Math.abs((c.top+c.bottom)/2-(t.top+t.bottom)/2)<6,w:c.width>=30&&c.height>=44}});ok(l.mid&&l.w,'a caixa fica na linha do nome, com área de toque '+JSON.stringify(l))}
await x.act('qall',D.id);await W(300);
r=await ev(T=>({n:ui.qz.ids.length,tp:[...new Set(ui.qz.ids.map(i=>T[i]))].sort().join(',')}),D.tp);ok(r.n===8&&r.tp==='Crase,Regência nominal e verbal','Resolver os marcados: só as 8 dos dois assuntos '+JSON.stringify(r));
await ev(()=>{ui.qz=null;render()});await W(200);
r=await row();ok(r.sel==='2 de 4 marcados','ao voltar da bateria, a marca continua '+JSON.stringify(r));
await x.act('qwrong',D.id);await W(300);r=await ev(T=>ui.qz.ids.map(i=>T[i]).join(','),D.tp);ok(r==='Crase','Só as erradas: só a errada dos marcados '+r);
await ev(()=>{ui.qz=null;render()});await W(200);
await x.act('qgsx');r=await row();ok(!r.sel&&!/marcados/.test(r.b)&&await ev(()=>!document.querySelector('[data-qgk]:checked')),'Desmarcar limpa tudo');
await mark('Pontuação');await x.act('qback');await W(200);await ev(id=>{document.querySelector(`[data-act=qopen][data-id="${id}"]`).click()},D.id);await W(300);
r=await row();ok(!r.sel&&await ev(()=>!document.querySelector('[data-qgk]:checked')),'sair e voltar ao caderno: a marca some');
await ev(id=>{ui.qcad=id;ui.qgs=null;render()},D.one);await W(200);ok(await ev(()=>!document.querySelector('[data-qgk]')),'caderno de um assunto só: sem caixas');
/* caderno de erros */
await x.act('qback');await W(200);await x.act('qerrgo',await ev(()=>current().id));await W(300);
r=await ev(()=>[...document.querySelectorAll('.qzef .lb')].map(e=>e.textContent));ok(!r.includes('Tópico'),'caderno de erros: sem o filtro Tópico '+JSON.stringify(r));
await mark('Pontuação');r=await row();ok(r.b==='Resolver os marcados'&&/^2 questões/.test(r.n)&&r.sel==='1 de 4 marcados','caderno de erros: grupo marcado, 2 questões '+JSON.stringify(r));
await x.act('qall',await ev(()=>qErrM().id));await W(300);r=await ev(()=>{const o=qLoad(ui.qz.cad);return ui.qz.ids.map(i=>o.qs.find(q=>q.id===i).tp).join(',')});ok(r==='Pontuação,Pontuação','Resolver os marcados no caderno de erros: só as de Pontuação '+r);
await ev(()=>{ui.qz=null;render()});await W(200);
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.slice(0,2).join(' | '));
await b.close();process.exit(bad?1:0);
