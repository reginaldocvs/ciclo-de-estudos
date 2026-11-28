/* Questões do caderno na revisão por grupo (etapa 4) e na revisão de bloco (etapa 5):
   - grupo: na vez da disciplina, o cartão "Questões do caderno" do ciclo de revisão, com as sessões do grupo; a sessão leva o nome do caderno embaixo;
     resolver vira um registro da revisão (qtipo 'c') e o Desempenho diz "Revisão por grupos";
   - bloco: dentro da disciplina, a linha "nome do caderno · Sessão N · dd/mm · N questões" (o resumo diz "N no caderno"); entram todas,
     o número só diminui; o placar vai para a janela Registrar e vira registro (rid do bloco, qtipo 'b'); Desfazer o registro tira junto.
   Uso: node lint/qzrvgb.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const J=(n,t)=>JSON.stringify(Array.from({length:n},(_,i)=>({numero:i+1,disciplina:'X',topico:i%2?'Assunto B':'Assunto A',tipo:'CE',enunciado:t+' '+(i+1)+'.',gabarito:'C'})));
const A=async(ev,n,wr)=>{for(let i=0;i<n;i++){await ev(k=>qAns(k),i<wr?'E':'C');await W(40);await ev(()=>document.querySelector('.qznav [data-act=qnext]').click());await W(50)}};
/* revisão por grupo */
{const S0=JSON.parse(fs.readFileSync('dados/rico.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.rvf=null;delete S0.qnow;delete S0.qh;S0.qfim={rv:false,cad:false};
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 await ev(()=>document.querySelector('nav [data-tab=rev]').click());await W(300);
 const g=await ev(()=>rgInfo().list.find(o=>o.st==='disponivel').g.id);await x.act('rvstart',g);await W(400);
 const r0=await ev(j=>{const s=actives().find(s=>!gDone(s)),bid=s.of||s.id,G=grp(bid),L=CS().filter(x=>G.includes(x.subj)&&!x.review&&inSrc(x));const k=L[0].ses||L[0].id,P=qPrev({txt:j}),id=uid();qcL().push({id,subj:bid,ses:k,nome:'Caderno do grupo',n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});S.sel.subj=s.id;save();render();return {cy:!!S.rv.cy,cid:id,u:rvqUnits(bid).length}},J(12,'Grupo'));
 ok(!r0.cy&&r0.u===1,'revisão por grupo em andamento, com a sessão do grupo que tem caderno '+JSON.stringify(r0));
 let r=await ev(()=>{const c=document.querySelector('.rvqcard');return c?c.innerText.replace(/\s+/g,' '):null});
 ok(r&&/Questões do caderno de/.test(r)&&/Caderno do grupo/.test(r)&&/12 questões/.test(r),'o cartão "Questões do caderno" aparece, com o nome do caderno na sessão '+JSON.stringify(r&&r.slice(0,200)));
 await ev(()=>document.querySelector('.rvqcard [data-act=rvqgo]').click());await W(300);const n=await ev(()=>ui.qz?ui.qz.ids.length:0);ok(n===12,'Resolver abre as 12');await A(ev,n,3);
 r=await ev(c=>({rec:S.sessions.filter(x=>x.qtipo==='c'&&x.qcad===c&&x.rid===S.rv.id).map(x=>x.ac+'/'+x.tq),h:((S.qh||{})[c]||[]).slice(-1)[0]}),r0.cid);
 ok(r.rec.join()==='9/12'&&r.h&&r.h.k==='gr','ao terminar: registro 9/12 na revisão e "Revisão por grupos" no Desempenho '+JSON.stringify(r));
 ok(await ev(()=>QHK.gr==='Revisão por grupos'),'rótulo do Desempenho');
 ok(!errs.length,'grupo: sem erros de script '+errs.join(' | '));await b.close()}
/* revisão de bloco */
{const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qnow;delete S0.qh;S0.qfim={rv:false,cad:false};
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const D=await ev(j=>{S.blk=[{id:'m1',pos:1}];const s=inCycle()[0];S.sel.subj=s.id;S.sel.groups=[{id:'g1',nt:'Crase e regência',rows:[{id:'r1',kind:'aula',name:'Aula de crase',link:''}]}];addSession(s.goal);
  const k=S.sessions[S.sessions.length-1].ses,P=qPrev({txt:j}),id=uid();qcL().push({id,subj:s.of||s.id,ses:k,nome:'Caderno de crase',n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});
  const b=blkCur();tab='ciclo';save();render();return {sid:s.of||s.id,cid:id,key:blkKey(b),rid:bkRid(b)}},J(10,'Bloco'));
 let r=await ev(sid=>{const e=[...document.querySelectorAll('.blkc .bks')].find(x=>x.querySelector(`[data-act=bkreg][data-id="${sid}"]`));return e?e.querySelector('.bks2').textContent:null},D.sid);
 ok(r&&/10 no caderno/.test(r),'o resumo da disciplina diz "10 no caderno" '+JSON.stringify(r));
 await ev(([k,sid])=>{ui.bko=k.replace(':','.')+'|'+sid;render()},[D.key,D.sid]);await W(250);
 r=await ev(()=>{const c=document.querySelector('.blkc .bkqcad');return c?c.textContent.replace(/\s+/g,' ').trim():null});
 ok(r&&/^Caderno de crase\s*·?\s*Sessão 1\s*·?\s*\d\d\/\d\d\s*·?\s*10 questões/.test(r)&&/Resolver/.test(r),'na disciplina aberta: "Caderno de crase · Sessão 1 · dd/mm · 10 questões" e Resolver '+JSON.stringify(r));
 await ev(()=>document.querySelector('.bkqcad .qnb').click());await W(250);
 r=await ev(()=>{const d=document.querySelector('.qndlg');return d?{t:d.textContent.replace(/\s+/g,' '),ct:!!d.querySelector('.qnct'),plus:d.querySelector('[data-act=qnw][data-d="1"]').disabled}:null});
 ok(r&&/até 10/.test(r.t)&&!r.ct&&r.plus,'janelinha: até 10, sem a conta do caderno e sem "+" (só diminui) '+JSON.stringify(r));
 await ev(()=>{const e=document.querySelector('.qnwin');e.value='6';e.dispatchEvent(new Event('change',{bubbles:true}))});await W(120);await ev(()=>document.querySelector('.qndlg [data-act=qnok]').click());await W(250);
 await ev(()=>document.querySelector('.bkqcad [data-act=bkqgo]').click());await W(300);let n=await ev(()=>ui.qz?ui.qz.ids.length:0);ok(n===6,'Resolver abre as 6 escolhidas '+n);await A(ev,n,2);
 r=await ev(c=>((S.qh||{})[c]||[]).slice(-1)[0],D.cid);ok(r&&r.k==='bk','Desempenho do caderno: "Revisão de bloco" '+JSON.stringify(r));
 await ev(()=>{ui.qz=null;render()});await W(200);
 r=await ev(()=>((document.querySelector('.blkc .bkqcad')||{}).textContent||'').replace(/\s+/g,' '));ok(/✓ 4\/6 · 67%/.test(r)&&/Refazer/.test(r),'o placar aparece na linha, com Refazer '+JSON.stringify(r));
 await ev(sid=>document.querySelector(`[data-act=bkreg][data-id="${sid}"]`).click(),D.sid);await W(350);
 ok(await ev(()=>/✓ 4\/6/.test((document.querySelector('#modal [data-f=bkreg] .bkqcad')||{}).textContent||'')),'a janela Registrar mostra o placar');
 /* janelinha aberta da janela Registrar volta para ela */
 await x.submit('#modal form[data-f=bkreg]');await W(400);
 r=await ev(([sid,rid])=>({rec:S.sessions.filter(x=>x.qtipo==='b'&&x.subj===sid).map(x=>({ac:x.ac,tq:x.tq,rid:x.rid===rid,qses:!!x.qses})),qd:Object.keys(S.bkqd||{}).length,ln:!!document.querySelector('.blkc .bkqcad')}),[D.sid,D.rid]);
 ok(r.rec.length===1&&r.rec[0].ac===4&&r.rec[0].tq===6&&r.rec[0].rid&&r.rec[0].qses&&!r.qd&&!r.ln,'registrar: um registro 4/6 no bloco; a linha some da disciplina revisada '+JSON.stringify(r));
 await ev(()=>{const b=blkL()[0];ui.bkv=b.id;render()});await W(250);await ev(sid=>{const e=document.querySelector(`[data-act=bkunreg][data-id="${sid}"]`);e&&e.click()},D.sid);await W(300);
 r=await ev(sid=>S.sessions.filter(x=>x.qtipo==='b'&&x.subj===sid).length,D.sid);ok(r===0,'Desfazer o registro tira o registro do caderno junto');
 ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
 ok(!errs.length,'bloco: sem erros de script '+errs.join(' | '));await b.close()}
process.exit(bad?1:0);
