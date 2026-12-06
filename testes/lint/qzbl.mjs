/* Aba Questões: blocos que abrem e fecham.
   - sem escolha, abre só o da disciplina da vez no ciclo; a escolha fica lembrada (recarregar a página);
   - nome, contagem e setinha abrem e fecham; + Caderno e + Simulado ficam no cabeçalho (bloco aberto ou fechado) e não abrem o bloco;
   - lista inteira (sem Mostrar mais), do caderno mais novo ao mais antigo (no mesmo dia, o criado por último primeiro), caderno de erros no topo;
   - a contagem em pedaços que não quebram por dentro; sem rolagem para o lado.
   Uso: node lint/qzbl.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const Q=JSON.stringify([1,2,3].map(i=>({numero:i,disciplina:'X',topico:'Tema',tipo:'CE',enunciado:`Afirmação ${i}.`,gabarito:'C'})));
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900,qzall:false});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const A=await ev(q=>{const L=qSubs(),mk2=(nome,subj,d)=>{const P=qPrev({txt:q}),id=uid();qcL().push({id,subj,nome,n:3,ce:3,me:0,d});qSave(id,{qs:P.qs});return id};
 for(let i=1;i<=8;i++)mk2('Aula '+i,L[0].id,i===3?'2026-11-01':today());mk2('Outro',L[1].id,today());mk2('Prova',QAV,today());
 tab='qz';save();render();return {a:L[0].id,b:L[1].id,cur:(current().of||current().id)}},Q);
const st=()=>ev(()=>[...document.querySelectorAll('.qzs')].map(c=>({id:c.querySelector('[data-act=qzstog]').dataset.id,op:c.classList.contains('op'),ex:c.querySelector('.qzhtb').getAttribute('aria-expanded'),rows:[...c.querySelectorAll('.qzr .snt')].map(e=>e.textContent),add:!!c.querySelector('.qzht [data-act=qnew]')})));
let s=await st();const sa=s.find(z=>z.id===A.a);
ok(A.cur===A.a&&s.filter(z=>z.op).map(z=>z.id).join()===A.a&&sa.ex==='true','abre só o da disciplina da vez '+JSON.stringify(s.map(z=>z.id+':'+z.op)));
ok(sa.rows.length===9&&sa.rows[0]==='Caderno de erros','lista inteira: caderno de erros + 8 cadernos, sem Mostrar mais '+sa.rows.length);
ok(await ev(()=>!document.querySelector('.qzs [data-act=pgmore],.qzs .pgmore')),'sem "Mostrar mais" na lista');
ok(sa.rows.slice(1).join()==='Aula 8,Aula 7,Aula 6,Aula 5,Aula 4,Aula 2,Aula 1,Aula 3','do mais novo ao mais antigo (no mesmo dia, o criado por último primeiro) '+sa.rows.slice(1).join());
ok(s.every(z=>z.add),'+ Caderno no cabeçalho de todos os blocos, abertos ou fechados');
/* abrir pelo nome, fechar pela setinha */
await ev(id=>document.querySelector(`.qzhtb[data-id="${id}"]`).click(),A.b);await W(200);s=await st();ok(s.find(z=>z.id===A.b).op,'tocar no nome abre');
await ev(id=>document.querySelector(`.qzht .mtog[data-id="${id}"]`).click(),A.b);await W(200);s=await st();ok(!s.find(z=>z.id===A.b).op,'a setinha fecha');
/* + Caderno com o bloco fechado: abre o Novo caderno, sem abrir o bloco */
await ev(id=>document.querySelector(`.qzht [data-act=qnew][data-id="${id}"]`).click(),A.b);await W(300);
r0:{const r=await ev(id=>({nov:!!ui.qimp,subj:ui.qimp&&ui.qimp.subj}),A.b);ok(r.nov&&r.subj===A.b,'+ Caderno no bloco fechado abre o Novo caderno da disciplina '+JSON.stringify(r))}
await ev(()=>{ui.qimp=null;render()});await W(200);s=await st();ok(!s.find(z=>z.id===A.b).op,'e o bloco continua fechado');
/* lembra depois de recarregar: Avulsos aberto, disciplina da vez fechada */
await ev(()=>document.querySelector('.qzhtb[data-id="_av"]').click());await W(150);await ev(id=>document.querySelector(`.qzhtb[data-id="${id}"]`).click(),A.a);await W(150);
await p.reload();await W(900);await ev(()=>{tab='qz';render()});await W(300);s=await st();
ok(s.find(z=>z.id==='_av').op&&!s.find(z=>z.id===A.a).op,'depois de recarregar: lembra o que foi aberto e fechado '+JSON.stringify(s.map(z=>z.id+':'+z.op)));
ok(await ev(()=>!!document.querySelector('.qzht [data-act=qsim]')),'Avulsos: + Simulado no cabeçalho');
/* contagem em pedaços, sem quebrar por dentro */
r1:{const r=await ev(()=>[...document.querySelectorAll('.qzsm.tdsep>span')].filter(e=>e.getClientRects().length>1||e.getBoundingClientRect().height>30).length);ok(r===0,'contagem: nenhum pedaço quebrado por dentro '+r)}
await p.screenshot({path:`saida/qzbl-${w}.png`});
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.slice(0,2).join(' | '));
await b.close();process.exit(bad?1:0);
