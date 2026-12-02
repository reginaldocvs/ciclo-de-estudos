/* Resolver com mais de 80 questões: a tira de traços vira uma barra; tocar nela abre a grade com os números (cor de cada resposta, a atual marcada)
   e tocar num número vai para a questão e fecha a grade. Com até 80, continuam os traços clicáveis.
   Uso: node lint/qzgrade.mjs [largura=390]   FOTOS=1 grava saida/grade-* */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390),FOTOS=!!process.env.FOTOS;let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.qfim={rv:false,cad:false};
const J=n=>JSON.stringify([...Array(n)].map((_,i)=>({numero:i+1,disciplina:'X',topico:'Assunto '+(i%5+1),tipo:'CE',enunciado:'Item '+(i+1)+'.',gabarito:'C'})));
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const mkCad=n=>ev(([j,n])=>{const s=actives()[0],id=uid(),P=qPrev({txt:j});qcL().push({id,subj:s.of||s.id,nome:'C'+n,n:P.qs.length,ce:P.ce,me:P.me,d:today()});qSave(id,{qs:P.qs});save();return id},[J(n),n]);
const big=await mkCad(131),small=await mkCad(10);
await ev(c=>{tab='qz';const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i:0,res:{},fix:false})},big);await W(300);
await ev(()=>qAns('C'));await W(300);await ev(()=>qAns!==undefined&&document.querySelector('[data-act=qnext]').click());await W(300);await ev(()=>qAns('E'));await W(300);
ok(await ev(()=>!!document.querySelector('.qzpr1b')&&!document.querySelector('.qzgrid')&&!document.querySelector('.qzps')),'131 questões: a barra, sem grade aberta e sem traços');
await ev(()=>document.querySelector('.qzpr1b').click());await W(300);
const g=await ev(()=>{const c=[...document.querySelectorAll('.qzgrid .qzgc')];return {n:c.length,c0:c[0].className,c1:c[1].className,t:c[130].textContent,exp:document.querySelector('.qzpr1b').getAttribute('aria-expanded')}});
ok(g.n===131&&/\bok\b/.test(g.c0)&&/\bno\b/.test(g.c1)&&/\bcur\b/.test(g.c1)&&g.t==='131'&&g.exp==='true','tocar na barra abre a grade: 131 números, 1 certa, 2 errada e atual '+JSON.stringify(g));
if(FOTOS){await W(150);await p.screenshot({path:`saida/grade-${w}.png`})}
await ev(()=>document.querySelectorAll('.qzgrid .qzgc')[89].click());await W(300);
ok(await ev(()=>ui.qz.i===89&&!document.querySelector('.qzgrid')&&/Questão 90/.test(document.querySelector('.qzn').textContent)),'tocar no 90 vai para a questão 90 e fecha a grade');
await ev(()=>document.querySelector('.qzpr1b').click());await W(250);
ok(await ev(()=>{const g=document.querySelector('.qzgrid'),c=g.querySelector('.cur'),G=g.getBoundingClientRect(),C=c.getBoundingClientRect();return c.textContent==='90'&&C.top>=G.top&&C.bottom<=G.bottom}),'na questão 90, a grade abre já mostrando o 90');
if(FOTOS){await W(150);await p.screenshot({path:`saida/grade-90-${w}.png`})}
await ev(()=>document.querySelector('.qzpr1b').click());await W(200);
ok(await ev(()=>!document.querySelector('.qzgrid')),'tocar de novo na barra fecha a grade');
await ev(c=>{ui.qz=null;const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i:0,res:{},fix:false})},small);await W(300);
ok(await ev(()=>document.querySelectorAll('.qzps').length===10&&!document.querySelector('.qzpr1b')),'10 questões: continuam os traços');
ok(!errs.length,'sem erros no console '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
