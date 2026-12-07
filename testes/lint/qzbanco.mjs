/* Banco de questões (antes Montar simulado): filtros sobre todas as questões e a chave Como simulado.
   - filtros: Tipo, Nível, Situação, Origem; cadernos e assuntos (com subassuntos) por disciplina; o "de N" e o total acompanham;
   - desligada a chave: cria um caderno avulso comum (bk) com cópias ligadas à origem, que não volta para o banco;
   - no caderno do banco: a resposta vale na origem, o Ver questões tira daqui (a original fica), excluir a original tira a cópia;
   - ligada: monta o simulado como antes.
   Uso: node lint/qzbanco.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const mkQ=(tps,n,o)=>JSON.stringify(Array.from({length:n},(_,i)=>({numero:i+1,disciplina:'X',topico:tps[i%tps.length],tipo:i%3?'CE':'ME',enunciado:`${o} questão ${i+1} sobre o assunto.`,...(i%3?{gabarito:'C'}:{alternativas:{A:'um',B:'dois',C:'três',D:'quatro'},gabarito:'B'}),nivel:['fácil','médio','difícil'][i%3],origem:i%2?'criada':'extraida'})));
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const ids=await ev(J=>{const SB=qSubs(),add=(subj,nome,j)=>{const P=qPrev({txt:j}),id=uid();qcL().push({id,subj,nome,n:P.qs.length,ce:1,me:1,d:today()});qSave(id,{qs:P.qs});return {id,P}};
 const a=add(SB[0].id,'Aulas 01-02',J[0]),c=add(SB[0].id,'Aulas 03-04',J[1]);add(SB[1].id,'Aula 01',J[2]);add('_av','Prova anterior',J[3]);
 S.qa=S.qa||{};const A=S.qa[a.id]={};a.P.qs.slice(0,4).forEach((q,i)=>{A[q.id]=[{d:today(),ok:i%2===0}]});tab='qz';ui.qcad=null;save();render();return {g:SB[0].id,a:a.id,c:c.id}},
 [mkQ(['Crase - Regra geral','Crase - Casos proibidos','Pontuação'],9,'Aulas 1'),mkQ(['Concordância','Regência - Verbal','Regência - Nominal'],6,'Aulas 3'),mkQ(['Atos administrativos','Poderes'],6,'Adm'),mkQ(['Diversos'],4,'Prova')]);
await W(300);
ok(await ev(()=>!!document.querySelector('[data-act=qsim]')&&document.querySelector('[data-act=qsim]').textContent==='Banco de questões'),'no cabeçalho dos Avulsos, o link Banco de questões');
await x.act('qsim');await W(300);
const de=()=>ev(g=>{const r=document.querySelector(`.qsimdlg input[data-g="${g}"]`);return +(r.closest('.qsimr').querySelector('.qsimd').textContent.replace(/\D/g,''))},ids.g);
const hd=await ev(()=>({h:document.querySelector('.qsimdlg h2').textContent,sw:document.querySelector('[data-act=qsimsw]').getAttribute('aria-checked'),bt:document.querySelector('.qsimdlg form .btn:not(.g)').textContent,f:['Tipo','Nível','Origem','Situação'].filter(l=>document.querySelector(`.qsimdlg [role=group][aria-label="${l}"]`))}));
ok(hd.h==='Banco de questões'&&hd.sw==='true'&&hd.bt==='Montar simulado'&&hd.f.length===4,'janela: título, Como simulado ligada, filtros Tipo, Nível, Origem e Situação '+JSON.stringify(hd));
ok(await de()===15,'Disciplina A: de 15 (os dois cadernos) '+await de());
await x.act('qsimtq','CE');ok(await de()===10,'Tipo Certo/Errado: de 10 '+await de());await x.act('qsimtq','all');
await x.act('qsimnv','fácil');ok(await de()===5,'Nível Fácil: de 5 '+await de());await x.act('qsimnv','all');
await x.act('qsimsi','1');ok(await de()===2,'Situação Errei: de 2 (a última resposta errada) '+await de());await x.act('qsimsi','0');ok(await de()===11,'Nunca fiz: de 11 '+await de());await x.act('qsimsi','all');
await x.act('qsimavo',ids.g);
const sm=()=>ev(()=>document.querySelector('.qsimdlg .qsimavt').textContent);
ok(/^Todos os cadernos.*todos os assuntos$/.test(await sm()),'linha da disciplina: Todos os cadernos · todos os assuntos '+await sm());
await x.act('qsimax',ids.c);ok(await de()===9&&/^1 de 2 cadernos/.test(await sm()),'desmarcar Aulas 03-04: de 9, "1 de 2 cadernos" '+await de()+' '+await sm());await x.act('qsimax',ids.c);
/* subassuntos recolhidos: só os assuntos à vista, setinha nos que têm 2 ou mais subassuntos; linha entre os itens */
const vis=()=>ev(()=>[...document.querySelectorAll('.qsimdlg [data-act=qsimtx]')].map(e=>e.dataset.id));
let v0=await vis();const tg=await ev(()=>({to:[...document.querySelectorAll('.qsimdlg [data-act=qsimto]')].map(e=>e.dataset.id+':'+e.getAttribute('aria-expanded')),gp:[...document.querySelectorAll('.qsimdlg .qsimgp')].map(e=>e.children.length),ln:getComputedStyle(document.querySelector('.qsimdlg .qsimgp>*+*')).borderTopStyle}));
ok(v0.length===4&&v0.every(k=>k.split('|').length===2)&&tg.to.length===2&&/crase:false$/.test(tg.to[0])&&/regencia:false$/.test(tg.to[1])&&tg.gp.join()==='2,4'&&tg.ln==='solid','fechado: 4 assuntos sem os subassuntos, setinha na Crase e na Regência, linha entre os itens '+JSON.stringify({v0,tg}));
const tk=tg.to[0].split(':')[0];await x.act('qsimto',tk);
const cap=await ev(g=>[...document.querySelectorAll('.qsimdlg [data-act=qsimtx]')].map(e=>e.dataset.id),ids.g);
ok(cap.length===6&&cap.filter(k=>k.startsWith(tk+'|')).length===2&&await ev(k=>document.querySelector(`[data-act=qsimto][data-id="${k}"]`).getAttribute('aria-expanded'),tk)==='true','setinha abre os 2 subassuntos da Crase '+cap.length);
await x.act('qsimtx',cap[0]);ok(await de()===9&&/4 de 6 assuntos/.test(await sm()),'desmarcar Crase: sai com os dois subassuntos (de 9, "4 de 6 assuntos") '+await de()+' '+await sm());
await x.act('qsimtx',cap[2]);ok(await de()===12,'marcar só "Casos proibidos" (subassunto de Crase desmarcada): de 12 '+await de());
const crl=()=>ev(k=>document.querySelector(`[data-act=qsimtx][data-id="${k}"]`).closest('label').querySelector('.mut').textContent,tk);
await x.act('qsimto',tk);ok((await vis()).length===4&&/1 de 2 subassuntos/.test(await crl()),'fechada com só um subassunto: "1 de 2 subassuntos" '+await crl());await x.act('qsimto',tk);await x.act('qsimtx',cap[0]);await x.act('qsimtx',cap[0]);
ok(await de()===15,'Crase marcada de novo: de 15 '+await de());
/* desligada: caderno do banco */
await x.act('qsimsw');
let r=await ev(()=>({bt:document.querySelector('.qsimdlg form .btn:not(.g)').textContent,tl:!!document.querySelector('.qsimdlg [name=qstl]'),ph:document.querySelector('.qsimdlg [name=qsnome]').placeholder,t:document.getElementById('qsimt').textContent}));
ok(r.bt==='Criar caderno'&&!r.tl&&/^Caderno de /.test(r.ph)&&/no caderno$/.test(r.t),'chave desligada: Criar caderno, sem tempo de prova '+JSON.stringify(r));
await x.fill(`.qsimdlg input[data-g="${ids.g}"]`,'4');await ev(()=>document.querySelector('[data-f=qsim]').requestSubmit());await W(400);
r=await ev(()=>{const m=qcM(ui.qcad),o=qLoad(m.id);return {bk:m.bk,sim:!!m.sim,av:m.subj===QAV,n:o.qs.length,src:o.qs.every(q=>q.src&&qcM(q.src[0])),bt:(document.querySelector('[data-act=qall]')||{}).textContent,u:(document.querySelector('#undo,.toast')||{}).textContent||''}});
ok(r.bk===1&&!r.sim&&r.av&&r.n===4&&r.src&&/Resolver/.test(r.bt),'Criar caderno: avulso comum com 4 cópias ligadas à origem '+JSON.stringify(r));
const bk=await ev(()=>ui.qcad);
await ev(()=>{ui.qcad=null;render()});await W(200);await x.act('qsim');ok(await de()===15,'o caderno do banco não volta para o banco: de 15 '+await de());await x.act('qsimx');
/* resposta vale na origem */
r=await ev(id=>{const q=qLoad(id).qs[0],[c,qid]=q.src,n0=((S.qa[c]||{})[qid]||[]).length;ui.qz=null;ui.qcad=id;render();return {c,qid,n0}},bk);await W(250);
await x.act('qall',bk);await W(300);await ev(()=>{const q=qLoad(ui.qz.cad).qs.find(z=>z.id===ui.qz.ids[ui.qz.i]);qAns(q.t==='CE'?'C':'B')});await W(300);
const n1=await ev(r=>{const id=ui.qz.cad,q=qLoad(id).qs.find(z=>z.id===ui.qz.ids[0]);const [c,qid]=q.src;return ((S.qa[c]||{})[qid]||[]).filter(e=>e.sim).length},r);
ok(n1>=1,'resposta no caderno do banco vale na origem (marcada para não contar duas vezes) '+n1);
await ev(()=>{ui.qz=null;render()});await W(200);
/* Ver questões: tirar daqui */
await ev(id=>{ui.qdx={id,sel:[]};render()},bk);await W(250);await ev(()=>document.querySelector('#modal [data-qdx]').click());await W(150);
r=await ev(()=>[...document.querySelectorAll('#modal .qdxic button')].map(e=>e.getAttribute('aria-label')).join(','));ok(r==='Copiar a marcada,Tirar a marcada do caderno','Ver questões no caderno do banco: copiar e tirar '+r);
const src0=await ev(id=>qLoad(id).qs.find(q=>q.id===ui.qdx.sel[0]).src,bk);
await ev(()=>document.querySelector('#modal [data-act=qdxout]').click());await W(350);
r=await ev(([id,s])=>({n:qLoad(id).qs.length,o:!!qLoad(s[0]).qs.find(q=>q.id===s[1]),t:(document.querySelector('#undo')||{}).textContent||''}),[bk,src0]);
ok(r.n===3&&r.o&&/tirada do caderno/.test(r.t),'tirar: sai do caderno do banco, a original fica '+JSON.stringify(r));
/* excluir a original tira a cópia */
const s1=await ev(id=>qLoad(id).qs[0].src,bk);await ev(s=>{qDelQs(s[0],[s[1]]);save();render()},s1);await W(200);
ok(await ev(id=>qLoad(id).qs.length===2,bk),'excluir a original tira a cópia do caderno do banco');
/* ligada: simulado */
await ev(()=>{ui.qcad=null;ui.qdx=null;render()});await W(200);await x.act('qsim');await x.fill(`.qsimdlg input[data-g="${ids.g}"]`,'3');await ev(()=>document.querySelector('[data-f=qsim]').requestSubmit());await W(400);
r=await ev(()=>{const m=qcM(ui.qcad);return {sim:m.sim,bk:!!m.bk,n:qLoad(m.id).qs.length}});ok(r.sim===1&&!r.bk&&r.n===3,'chave ligada: monta o simulado '+JSON.stringify(r));
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.slice(0,2).join(' | '));
await b.close();process.exit(bad?1:0);
