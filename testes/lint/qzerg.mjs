/* Caderno de erros por disciplina (um caderno só, visto por disciplina):
   - cada disciplina tem a linha, mesmo vazia; os Avulsos só com caderno avulso; o erro vai para onde está o caderno da questão (avulso → Avulsos);
   - aberto por uma disciplina: só as dela, sem o filtro Tópico (os grupos marcáveis fazem esse papel), a escolha de outra disciplina não esconde nada;
   - bateria não entregue, Desempenho e Zerar respostas de cada disciplina são só dela;
   - Montar simulado: Só do caderno de erros e a escolha de cadernos avulsos (a escolha só vale com a lista à vista);
   - consolidação sem a opção "Do caderno de erros".
   Uso: node lint/qzerg.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.paused={};delete S0.rv;delete S0.qc;delete S0.qa;delete S0.qzp;delete S0.qh;delete S0.qerr;delete S0.qnow;S0.qfim={cad:false,sim:false};
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const J=(pre,n,tp)=>JSON.stringify(Array.from({length:n},(_,i)=>({numero:i+1,disciplina:'Português',topico:tp(i),tipo:'CE',enunciado:pre+' item '+(i+1)+'.',gabarito:'C'})));
const D=await ev(([ja,jb,jc,jd])=>{const L=qSubs(),A=L[0],B=L[1],C=L[2];const mkc=(subj,nome,j,d)=>{const id=uid(),P=qPrev({txt:j});qcL().push({id,subj,nome,n:P.qs.length,ce:P.qs.length,me:0,d:d||today()});qSave(id,{qs:P.qs});return id};
 const ca=mkc(A.id,'Caderno A',ja),cb=mkc(B.id,'Caderno B',jb),v1=mkc(QAV,'Prova 1',jc,'2026-11-01'),v2=mkc(QAV,'Prova 2',jd,'2026-11-02');
 const g=(c,n)=>qLoad(c).qs.slice(0,n).forEach(q=>{qErr().q[c+'|'+q.id]={m:1,d:today()}});g(ca,4);g(cb,1);g(v1,2);qErrSync();tab='qz';ui.qcad=null;save();render();
 return {A:A.id,An:A.name,B:B.id,C:C.id,ca,cb,v1,v2}},[J('A',6,i=>i<2?'Tema Um':'Tema Dois'),J('B',3,()=>'Tema Três'),J('Prova um',4,()=>'Diversos'),J('Prova dois',4,()=>'Diversos')]);
await W(300);
/* 1) as linhas */
let r=await ev(G=>G.map(g=>{const e=document.querySelector(`[data-act=qerrgo][data-id="${g}"]`);return e?e.textContent.replace(/\s+/g,' ').trim():null}),[D.A,D.B,D.C,'_av']);
ok(/4 questões/.test(r[0])&&/1 questão/.test(r[1])&&/nenhuma questão/.test(r[2])&&/2 questões/.test(r[3]),'linhas: A 4, B 1, C vazia, Avulsos 2 (o erro fica onde está o caderno) '+JSON.stringify(r));
/* 2) A: sem Tópico, grupo marcado; filtro de outra disciplina não esconde */
await ev(()=>{qErr().f.s='zzz';qErr().f.t='nada';save()});await x.act('qerrgo',D.A);await W(300);
r=await ev(()=>({n:+(document.querySelector('.qzsh .mut').textContent.replace(/\D/g,'')),lb:[...document.querySelectorAll('.qzef .lb')].map(e=>e.textContent),f:!!document.querySelector('.qzefn')}));
ok(r.n===4&&!r.lb.includes('Tópico')&&!r.lb.includes('Disciplina')&&!r.f,'A: as 4, sem Tópico (são os grupos marcáveis) e sem Disciplina, filtros velhos ignorados '+JSON.stringify(r));
await ev(()=>{const c=[...document.querySelectorAll('[data-qgk]')].find(e=>/Tema Dois/.test(e.getAttribute('aria-label')));c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))});await W(200);r=await ev(()=>[document.querySelector('.qzca .btn').textContent,document.querySelector('.qzca .qzqn').textContent.replace(/\s+/g,' ')]);ok(r[0]==='Resolver os marcados'&&/^2 questões/.test(r[1]),'grupo Tema Dois marcado: Resolver os marcados, 2 questões '+JSON.stringify(r));
await x.act('qgsx');await W(150);

/* 3) bateria não entregue (gabarito no fim) só na disciplina dela; Desempenho com a disciplina */
await ev(()=>{S.qfim={cad:true};save()});await x.act('qall',await ev(()=>qErrM().id));await W(300);
r=await ev(()=>({eg:ui.qz&&ui.qz.eg,k:ui.qz&&qzKey(ui.qz)}));ok(r.eg===D.A&&r.k.endsWith('|cad:'+D.A),'a bateria leva a disciplina na chave '+JSON.stringify(r));
await ev(()=>qAns('C'));await W(100);await ev(()=>{qzKeep();ui.qz=null;render()});await W(200);
ok(await ev(()=>!!document.querySelector('.qzdr')),'A: aparece a bateria não entregue');
await x.act('qback');await W(200);await x.act('qerrgo','_av');await W(300);ok(await ev(()=>!document.querySelector('.qzdr')),'Avulsos: não aparece a bateria de A');
await ev(()=>{S.qfim={cad:false};delete S.qzp;save()});
await x.act('qall',await ev(()=>qErrM().id));await W(300);r=await ev(()=>ui.qz.ids.length);ok(r===2,'Avulsos: Resolver tudo pega só as 2 dele '+r);
await ev(()=>{qAns('C');qzRec(ui.qz)});await ev(()=>{const z=ui.qz;z.done=true;ui.qz=null;render()});await W(200);
r=await ev(()=>(S.qh[qErrM().id]||[]).map(h=>h.g));ok(r.length===1&&r[0]==='_av','o Desempenho guarda a disciplina '+JSON.stringify(r));
ok(await ev(()=>!!document.querySelector('.qzhs')),'Avulsos: Desempenho aparece');
await x.act('qback');await W(200);await x.act('qerrgo',D.B);await W(300);ok(await ev(()=>!document.querySelector('.qzhs')),'B: sem o Desempenho dos Avulsos');
await ev(()=>{const m=qErrM(),o=qLoad(m.id);S.qa=S.qa||{};const A=S.qa[m.id]=S.qa[m.id]||{};o.qs.forEach(q=>{A[q.id]=[{d:today(),r:'C',ok:true}]});save()});
await x.act('qed',await ev(()=>qErrM().id));await W(300);await x.act('qzero',await ev(()=>qErrM().id));await W(300);
r=await ev(()=>{const m=qErrM(),o=qLoad(m.id),A=S.qa[m.id]||{};return o.qs.map(q=>[qErrGr(q),!!A[q.id]])});
const zb=r.filter(z=>z[0]===D.B),zo=r.filter(z=>z[0]!==D.B);ok(zb.every(z=>!z[1])&&zo.every(z=>z[1]),'Zerar respostas em B: só as de B '+JSON.stringify(r.map(z=>z[1]?1:0).join('')));
await ev(()=>{ui.qed=null;ui.ask=null;render()});
/* 4) simulado */
await ev(()=>{ui.qcad=null;render()});await x.act('qsim');await W(300);
r=await ev(()=>[...document.querySelectorAll('.qsimr')].map(e=>e.textContent.replace(/\s+/g,' ').trim()));ok(r.some(t=>/Avulsos.*de 8/.test(t))&&await ev(()=>!!document.querySelector('.qsimavt[data-id=_av]')),'simulado: Avulsos de 8, com a linha dos cadernos '+JSON.stringify(r));
await x.act('qsimavo','_av');await ev(v=>document.querySelector(`[data-act=qsimax][data-id="${v}"]`).click(),D.v1);await W(200);
r=await ev(()=>[document.querySelector('.qsimavt[data-id=_av]').textContent,[...document.querySelectorAll('.qsimr')].map(e=>e.textContent.replace(/\s+/g,' ').trim()).join(' / ')]);ok(/1 de 2 cadernos/.test(r[0])&&/Avulsos\s*de 4/.test(r[1]),'desmarcar Prova 1: 1 de 2, Avulsos de 4 '+JSON.stringify(r));
await x.act('qsimer');await W(200);
r=await ev(()=>[[...document.querySelectorAll('.qsimr')].map(e=>e.textContent.replace(/\s+/g,' ').trim()).join(' / '),!!document.querySelector('.qsimavt[data-id=_av]')]);
ok(/de 4/.test(r[0])&&/Avulsos\s*de 2/.test(r[0])&&!r[1],'Só do caderno de erros: só Prova 1 tem erros, a lista some e a escolha deixa de valer (Avulsos de 2) '+JSON.stringify(r));
await ev(()=>{document.querySelectorAll('[name=qsn]').forEach(e=>{e.value='9';e.dispatchEvent(new Event('input',{bubbles:true}))})});await ev(()=>document.querySelector('.qsimdlg form').requestSubmit());await W(300);
r=await ev(()=>{const m=qcL().find(c=>c.sim),E=qErr().q;return qLoad(m.id).qs.map(q=>qErrIn(E[q.src.join('|')]))});ok(r.length===7&&r.every(Boolean),'simulado montado só com as do caderno de erros (4 A + 1 B + 2 Avulsos) '+r.length);
/* 5) consolidação */
await ev(()=>{tab='rev';ui.csd={a:1,b:S.cycle||1,rd:S.set||1,f:'all',acc:false,p:qLim(),sel:{}};render()});await W(300);
r=await ev(()=>[...document.querySelectorAll('[data-act=csf]')].map(e=>e.textContent));ok(r.length===4&&!r.some(t=>/caderno de erros/i.test(t)),'consolidação: 4 opções, sem "Do caderno de erros" '+JSON.stringify(r));
await ev(()=>{ui.csd=null;tab='qz';ui.qcad=null;render()});await W(200);
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.slice(0,2).join(' | '));
await b.close();process.exit(bad?1:0);
