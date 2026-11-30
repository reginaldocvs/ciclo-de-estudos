/* A mesma questão em dois cadernos do plano:
   - prévia: avisa comentário do professor com reticências (fora de [...]) e questão que já está em outro caderno;
   - ao salvar, a repetida ganha o código da que já estava (a ligação fica mesmo com o texto mudado);
   - Editar questão: "Corrigir também em…" (marcado) corrige nas duas; desmarcado, só aqui, e seguem ligadas;
   - bandeira ⚑: o gabarito corrigido vale nas duas.
   Uso: node lint/qzlnk.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];delete S0.qc;delete S0.qa;delete S0.qzp;
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const Q1={numero:1,tipo:'CE',topico:'A',enunciado:'As associações só podem ser dissolvidas por decisão judicial.',gabarito:'C'};
const a=await ev(q=>{const s=current(),P=qPrev({txt:JSON.stringify([q])}),id=uid();qcL().push({id,subj:s.id,nome:'Aulas 8-9',n:1,ce:1,me:0,d:today()});qSave(id,{qs:P.qs});tab='qz';save();render();return id},Q1);
/* prévia */
const J=[Q1,{numero:2,tipo:'CE',topico:'A',enunciado:'Outra.',gabarito:'E',comentario:{comentario_do_arquivo:'Começo... fim.\nErrado.'}},{numero:3,tipo:'CE',topico:'A',enunciado:'Mais uma.',gabarito:'E',comentario:{comentario_do_arquivo:'Art. 5º [...] XVIII – independe (…) de autorização.\nErrado.'}}];
await ev(j=>{ui.qimp={subj:current().id,cad:null,ses:'',nome:'Base II',txt:j};render()},JSON.stringify(J));await W(300);
let t=await ev(()=>{const e=document.querySelector('.qzpv');return {t:e.innerText,wa:e.classList.contains('wa')}});
ok(/Na questão 2, o comentário do professor tem reticências/.test(t.t)&&!/questões 2 e 3/.test(t.t),'prévia: reticências só na 2 ([...] e (…) não contam) '+JSON.stringify(t.t));
ok(/A questão 1 já está em “Aulas 8-9”\. Ela entra assim mesmo\./.test(t.t)&&t.wa,'prévia: a questão 1 já está em outro caderno (em amarelo)');
/* salvar: ligação pelo código */
const D=await ev(A=>{qImpSave();const b2=ui.qcad,qa=qLoad(A).qs[0],qb=qLoad(b2).qs.find(q=>q.n===1);return {b2,lk:qb.lk,ida:qa.id,o3:qLoad(b2).qs.filter(q=>q.n!==1).every(q=>!q.lk)}},a);
ok(D.lk===D.ida&&D.o3,'ao salvar, a repetida ganha o código da que já estava; as outras não');
/* Editar questão: marcado */
const ed=async(txt,un)=>{await ev(d=>{const o=qLoad(d.b2);ui.qz=null;qzOpen({cad:d.b2,ids:o.qs.map(q=>q.id),i:0,res:{},fix:false});ui.qeq={cad:d.b2,id:o.qs.find(q=>q.n===1).id};render()},D);await W(250);
 return ev(([txt,un])=>{const c=document.querySelector('#modal [data-qtwe]');const r={has:!!c,on:c&&c.checked,lbl:c&&c.closest('label').innerText};if(un&&c)c.click();const f=document.querySelector('form[data-f=qeq]');f.querySelector('[name=qen]').value=txt;f.requestSubmit();return r},[txt,un])};
let r=await ed('As associações só podem ser dissolvidas por decisão judicial (corrigida).',false);await W(250);
let en=await ev(d=>[qLoad(d.b2).qs.find(q=>q.n===1).en,qLoad(a=d.a).qs[0].en],{...D,a});
ok(r.has&&r.on&&/Corrigir também em “Aulas 8-9”/.test(r.lbl)&&en[0]===en[1]&&/corrigida/.test(en[1]),'Editar questão: "Corrigir também em…" marcado corrige nas duas '+JSON.stringify(r));
r=await ed('Só aqui.',true);await W(250);
en=await ev(d=>[qLoad(d.b2).qs.find(q=>q.n===1).en,qLoad(d.a).qs[0].en],{...D,a});
const lig=await ev(d=>qEqTw(d.b2,qLoad(d.b2).qs.find(q=>q.n===1)).length,D);
ok(en[0]==='Só aqui.'&&/corrigida/.test(en[1])&&lig===1,'desmarcado: muda só aqui, e as duas seguem ligadas (pelo código) '+JSON.stringify(en));
/* sem cópia: sem a caixa */
await ev(d=>{const o=qLoad(d.b2);ui.qeq={cad:d.b2,id:o.qs.find(q=>q.n===2).id};render()},D);await W(200);
ok(await ev(()=>!document.querySelector('#modal [data-qtwe]')),'questão que só está aqui: sem a caixa');
/* gabarito pela bandeira */
await ev(d=>{ui.qeq=null;const o=qLoad(d.b2);ui.qz=null;qzOpen({cad:d.b2,ids:o.qs.map(q=>q.id),i:0,res:{},fix:false});render();qFixSet('E')},D);await W(200);
const g=await ev(d=>[qGab(qLoad(d.b2).qs.find(q=>q.n===1)),qGab(qLoad(d.a).qs[0])],{...D,a});
ok(g[0]==='E'&&g[1]==='E','bandeira ⚑: o gabarito corrigido vale nas duas '+JSON.stringify(g));
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
