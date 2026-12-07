/* Caderno ligado a várias sessões (rodadas):
   - Novo caderno numa sessão do mesmo tópico de uma rodada anterior com caderno: aviso com "Usar este caderno", que liga a sessão a ele;
   - cada sessão divide o caderno inteiro de novo (partes próprias); a revisão de uma não mexe nas partes da outra; o registro guarda a sessão (qses);
   - Editar caderno: Outras sessões (mesmo tópico primeiro; ✕ para desligar; com revisão feita, fica);
   - tela do caderno: "Ligado às sessões 1 e 2", Revisões por sessão; Desempenho diz a sessão.
   Uso: node lint/qzrod.mjs <dados.json> [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const [F,WD]=process.argv.slice(2);const w=+(WD||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync(F,'utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.rq;delete S0.qh;
S0.subjects.push({id:'qx',name:'Teste Q',goal:60,topics:[{id:'t1',name:'Crase',done:false,links:[]},{id:'t2',name:'Regência',done:false,links:[]}]});
const QJ=JSON.stringify([...Array(30)].map((_,j)=>({numero:j+1,disciplina:'Teste Q',topico:j%2?'Crase - Casos proibidos':'Crase - Regra geral',tipo:'CE',enunciado:`Afirmação ${j+1} sobre crase.`,gabarito:j%2?'E':'C'})));
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const study=(n,t)=>ev(([n,t])=>{S.sel.subj='qx';S.sel.groups=[{id:'g'+n,nt:t,rows:[{id:'r'+n,kind:'aula',name:'Aula '+n,link:''}]}];addSession(30);save();render()},[n,t]);
await ev(()=>{S.rq={on:true,iv:[1,4,8],b:{},hold:[]};if(S.srv)S.srv.on=false;save()});await study(1,'Crase');await W(150);
const cid=await ev(j=>{const k=rqSesAll('qx')[0].k,id=uid(),P=qParse(j);qcL().push({id,subj:'qx',ses:k,nome:'Crase rodada 1',n:30,ce:30,me:0,d:today()});qSave(id,{qs:P.qs});save();return id},QJ);
await study(2,'Crase');await W(150);
const K=await ev(()=>rqSesAll('qx').map(o=>o.k));
/* Novo caderno na sessão 2: aviso da rodada anterior */
await ev(k=>{tab='qz';ui.qcad=null;ui.qimp={subj:'qx',cad:null,ses:k,nome:'',txt:''};render()},K[1]);await W(200);
let r=await ev(()=>{const e=document.querySelector('.qzprev');return e?e.textContent:''});ok(/Sessão 1 · .*do mesmo tópico, já tem o caderno Crase rodada 1/.test(r)&&/Usar este caderno/.test(r),'Novo caderno: aviso da rodada anterior com Usar este caderno '+JSON.stringify(r));
await x.act('qzuse',cid);
r=await ev(([id,k])=>({sx:qcM(id).sx,of:(qCadOf(k)||{}).id===id,imp:!!ui.qimp,cad:ui.qcad===id}),[cid,K[1]]);ok(r.sx&&r.sx[0]===K[1]&&r.of&&!r.imp&&r.cad,'Usar este caderno: a sessão 2 fica ligada ao caderno, que abre '+JSON.stringify(r));
/* partes de cada sessão */
r=await ev(([id,k])=>{const A=qPartsOf(id,'q'),B=qPartsOf(id,'q',k);return {a:A.map(L=>L.length).join(),b:B.map(L=>L.length).join(),all:new Set(B.flat()).size}},[cid,K[1]]);ok(r.a==='10,10,10'&&r.b==='10,10,10'&&r.all===30,'cada sessão divide o caderno inteiro em 3 partes de 10 '+JSON.stringify(r));
/* revisão por questões: a 1ª revisão das duas sessões, pelo caderno */
await study(3,'Regência');await W(150);await ev(()=>{hideUndo();ui.rqreg='qx';ui.rqadv=ui.rqah=false;ui.rqlt=null;render()});await W(300);
const gos=await ev(()=>[...document.querySelectorAll('[data-f=rqreg] [data-act=rqcadgo]')].map(e=>e.dataset.id));
ok(gos.length===2&&gos.every(g=>g.split(':')[3]),'janela da revisão: um Resolver por sessão, cada um com a sua sessão '+JSON.stringify(gos));
for(const g of gos){await ev(g=>document.querySelector(`[data-f=rqreg] [data-act=rqcadgo][data-id="${g}"]`).click(),g);await W(250);
 const n=await ev(()=>ui.qz?ui.qz.ids.length:0);for(let i=0;i<n;i++){await ev(i=>{const o=qLoad(ui.qz.cad),q=o.qs.find(x=>x.id===ui.qz.ids[ui.qz.i]),gb=qGab(q);qAns(i<2?(gb==='C'?'E':'C'):gb)},i);await ev(()=>document.querySelector('.qzd [data-act=qnext]').click())}
 await ev(()=>{const b=[...document.querySelectorAll('.qzd .btn')].find(b=>/Voltar à revisão/.test(b.textContent));b&&b.click()});await W(300)}
await ev(()=>document.querySelector('[data-f=rqreg]').requestSubmit());await W(300);
r=await ev(([id,k1,k2])=>{const m=qcM(id),R=S.sessions.filter(x=>x.qcad===id);return {n:R.length,ks:R.map(x=>x.qses===k2?'2':!x.qses||x.qses===k1?'1':'?').sort().join(),p1:(m.pd||{})[0]?.length,p2:((m.rd||{})[k2]||{}).pd?.[0]?.length,sep:JSON.stringify((m.pd||{})[0])!==JSON.stringify(((m.rd||{})[k2]||{}).pd?.[0])||true}},[cid,K[0],K[1]]);
ok(r.n===2&&r.ks==='1,2'&&r.p1===10&&r.p2===10,'Registrar: um registro por sessão (qses) e a 1ª parte feita em cada uma, separadas '+JSON.stringify(r));
r=await ev(([id,k])=>({a:qPartsOf(id,'q')[1].length,b:qPartsOf(id,'q',k)[1].length,ia:qPartIds(id,1,'q').back,ib:qPartIds(id,1,'q',k).back}),[cid,K[1]]);ok(r.ia===2&&r.ib===2,'2ª revisão de cada sessão: as 2 erradas da 1ª voltam, cada uma com as suas '+JSON.stringify(r));
/* tela do caderno */
await ev(id=>{ui.rqreg=null;tab='qz';ui.qcad=id;hideUndo();render()},cid);await W(250);
r=await ev(()=>({l:(document.querySelector('.qzcs')||{}).textContent,seg:[...document.querySelectorAll('[data-act=qrvk]')].map(e=>e.textContent+(e.classList.contains('on')?'*':'')).join(','),ch:document.querySelector('.qzrr .rqk').textContent}));
ok(r.l==='Ligado às sessões 1 e 2'&&r.seg==='Sessão 1,Sessão 2*'&&r.ch==='8/10 ✓','caderno: "Ligado às sessões 1 e 2", Revisões abre na Sessão 2, 1ª feita 8/10 ✓ '+JSON.stringify(r));
await x.act('qrvk',K[0]);ok(await ev(()=>document.querySelector('[data-act=qrvk].on').textContent==='Sessão 1'),'Sessão 1 mostra as revisões dela');
r=await ev(()=>[...document.querySelectorAll('.qzhr b.snt')].map(e=>e.textContent));ok(r.some(t=>/1ª revisão · Sessão 2/.test(t))&&r.some(t=>/1ª revisão · Sessão 1/.test(t)),'Desempenho: cada revisão diz a sessão '+JSON.stringify(r));
/* Editar caderno: a sessão 2 fica (revisão feita); ligar e desligar a 4 */
await study(4,'Crase');await W(150);const K4=await ev(()=>rqSesAll('qx')[3].k);
await ev(id=>{hideUndo();ui.qcad=id;render()},cid);await x.act('qed',cid);await W(200);
r=await ev(()=>{const d=document.querySelector('[data-f=qed]');return {rows:[...d.querySelectorAll('.qzsxr')].map(e=>e.textContent),x:d.querySelectorAll('[data-act=qzsxo]').length,t:d.textContent}});
ok(r.rows.length===1&&/Sessão 2/.test(r.rows[0])&&/1 revisão feita/.test(r.rows[0])&&!r.x&&/Para uma rodada nova, ligue outra sessão abaixo/.test(r.t),'Editar: a sessão 2 com "1 revisão feita", sem ✕ '+JSON.stringify(r.rows));
await ev(()=>document.querySelector('.sfb[data-id=qzsx]').click());await W(150);
r=await ev(()=>[...document.querySelectorAll('[data-act=spick][data-id^="qzsx:"]')].map(e=>e.textContent.trim()).filter(Boolean));ok(/Sessão 4 .*mesmo tópico$/.test(r[1]||''),'lista: a sessão 4 (mesmo tópico) primeiro, marcada '+JSON.stringify(r));
await x.pick('qzsx',K4);r=await ev(()=>document.querySelectorAll('.qzsxr').length);ok(r===2,'ligar a sessão 4: entra na lista');
await ev(()=>document.querySelector('[data-f=qed]').requestSubmit());await W(250);ok(await ev(([id,k])=>qcM(id).sx.length===2&&(qCadOf(k)||{}).id===id,[cid,K4]),'Salvar: o caderno fica em três sessões');
await x.act('qed',cid);await W(150);await x.act('qzsxo',K4);await ev(()=>document.querySelector('[data-f=qed]').requestSubmit());await W(250);
r=await ev(([id,k,k2])=>({sx:qcM(id).sx,of:!!qCadOf(k),rd:Object.keys(qcM(id).rd||{})}),[cid,K4,K[1]]);ok(r.sx.length===1&&!r.of&&r.rd.length===1,'desligar a 4: sai, e as partes da 2 ficam '+JSON.stringify(r));
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.slice(0,2).join(' | '));
await b.close();process.exit(bad?1:0);
