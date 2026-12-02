/* Painel do Ciclo, antes de Iniciar: a revisão por questões que cai na sessão que vai começar mostra "Revisar com questões" (como no foco).
   O caso do 02/12: a posição tinha uma marca de Reiniciar meta (S.reopen) apontando para um registro já excluído; o app achava que o próximo
   registro se juntaria a ele e escondia o botão (só no foco, com o relógio ligado, ele aparecia). Agora a marca só vale se o registro existe.
   - sem marca: o botão aparece no painel;
   - marca para um registro excluído: o botão aparece, e o registro novo ganha uma sessão nova;
   - marca válida (Reiniciar meta de verdade, registro ainda lá): continua sem o botão, porque o próximo registro é a mesma sessão.
   Uso: node lint/rqpainel.mjs [largura=1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||1280);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.paused={};
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
/* revisão por questões ligada, com uma sessão anterior da disciplina da vez (a revisão dela cai na próxima sessão, a que vai começar) */
const D=await ev(()=>{const c=current(),bs=srBase({subj:c.id});S.rq={on:true,iv:[1,4,8],b:{},hold:[]};delete S.reopen;
 S.sessions=S.sessions.filter(x=>!(srBase(x)&&srBase(x).id===bs.id));S.sessions.push({id:'rqp1',subj:c.id,topic:null,min:60,cycle:S.cycle,set:S.set||1,review:false,kind:'aula',date:addD(today(),-1),items:[{kind:'aula',name:'Aula 1',link:''}]});
 S.progress[c.id]=0;save();tab='ciclo';render();return {id:c.id,base:bs.id}});await W(300);
const st=()=>ev(id=>({btn:!!document.querySelector('.edp [data-act=rqnow]'),prox:/Próxima revisão por questões/.test(document.querySelector('.edp')?.textContent||''),now:!!rqNowD(S.subjects.find(s=>s.id===id))}),D.id);
let r=await st();ok(r.btn&&r.now,'sem marca: "Revisar com questões" no painel, antes de Iniciar '+JSON.stringify(r));
await ev(id=>{S.reopen={[id]:{ses:'registro-excluido',cycle:S.cycle,set:S.set||1}};save();render()},D.id);await W(200);
r=await st();ok(r.btn&&r.now&&!r.prox,'marca de Reiniciar para um registro excluído: o botão continua no painel '+JSON.stringify(r));
const ses=await ev(id=>{const s=S.subjects.find(x=>x.id===id);S.sel.subj=id;return roOf(id)?'vale':'ignorada'},D.id);ok(ses==='ignorada','a marca é ignorada');
await ev(id=>{S.reopen={[id]:{ses:'rqp1',cycle:S.cycle,set:S.set||1}};save();render()},D.id);await W(200);
r=await st();ok(!r.btn&&!r.now,'marca válida (o registro ainda existe): sem o botão, o próximo registro é a mesma sessão '+JSON.stringify(r));
ok(!errs.length,'sem erros no console '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
