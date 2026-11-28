/* Caderno na revisão por sessões (etapa 3) e o número clicável:
   - o caderno da sessão se divide em uma parte por revisão de cada item (3); a revisão por questões desligada não aparece no caderno;
   - a aba Sessões e o cartão do Ciclo mostram "Sessão de dd/mm · N questões" com o número clicável e Resolver; resolver marca sozinho as aulas daquela sessão;
   - o número abre "Quantas resolver agora"; aberta da janela Registrar, volta para ela com ←, e o X fecha as duas;
   - o placar vai para a janela Registrar; ao registrar vira um registro (rid sr-, qcad, qpart, qtipo 's') e a parte fica fixa;
   - Desfazer revisão solta a parte; Pular descarta o placar;
   - na vez seguinte, a sessão pega a 2ª parte com as erradas de antes ("(2 voltaram)").
   Uso: node lint/qzrvs.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};S0.srvPt=[];delete S0.qc;delete S0.qnow;delete S0.rq;delete S0.qh;S0.qfim={rv:false,cad:false};
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const J=n=>JSON.stringify(Array.from({length:n},(_,i)=>({numero:i+1,disciplina:'X',topico:i%2?'Regência':'Crase',tipo:'CE',enunciado:'Item '+(i+1)+'.',gabarito:'C'})));
const D=await ev(j=>{const s=current();S.srv={on:true,n:2,y:3,start:addD(today(),-10)};s.topics.unshift({id:'cg',name:'Crase e regência',done:false,links:[]});
 const st=(id,d,a)=>S.sessions.push({id,ses:id,subj:s.id,topic:'cg',min:30,cycle:S.cycle,set:1,review:false,kind:'aula',date:addD(today(),d),items:[{kind:'aula',name:a,link:''}]});st('a1',-3,'Aula de crase');st('a2',-1,'Aula de regência');window.__st=st;
 const P=qPrev({txt:j}),id=uid();qcL().push({id,subj:s.id,ses:'a1',nome:'Caderno de crase',n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});save();render();
 return {sid:s.id,cid:id,parts:qPartsOf(id,'s').map(L=>L.length),q:qTyOn().join()}},J(18));
ok(JSON.stringify(D.parts)==='[6,6,6]'&&D.q==='s','caderno de 18 em 3 partes de 6 para a revisão por sessões (só ela ligada) '+JSON.stringify(D));
/* aba Sessões e Ciclo */
await ev(()=>{tab='rev';render()});await W(200);await ev(()=>document.querySelector('[data-act=rvt][data-id=sessoes]').click());await W(300);
let r=await ev(()=>{const c=document.querySelector('.srsc .srqcad');return c?{t:c.textContent.replace(/\s+/g,' '),n:(c.querySelector('.qnb')||{}).textContent,st:!!c.querySelector('.qst')}:null});
ok(r&&/^Caderno de crase\s*·?\s*Sessão 1\s*·?\s*\d\d\/\d\d/.test(r.t.trim())&&/6 questões/.test(r.t)&&r.n==='6'&&!r.st&&/Resolver/.test(r.t),'aba Sessões: "Caderno de crase · Sessão 1 · dd/mm · 6 questões", o 6 clicável (sem − e + na linha) e Resolver '+JSON.stringify(r));
await ev(()=>{tab='ciclo';render()});await W(250);ok(await ev(()=>!!document.querySelector('.srvc .srqcad [data-act=srqgo]')),'o cartão do Ciclo também tem a linha do caderno');
/* número clicável a partir da página */
await ev(()=>document.querySelector('.srvc .srqcad .qnb').click());await W(250);
r=await ev(()=>{const d=document.querySelector('.qndlg');return d?{t:d.textContent.replace(/\s+/g,' '),back:!!d.querySelector('[data-act=qnback].cback')}:null});
ok(r&&/até 6/.test(r.t)&&/Caderno com 18 · todas nas revisões/.test(r.t)&&/Com menos, vão primeiro as erradas e as não feitas/.test(r.t)&&!/Voltar a/.test(r.t)&&!r.back,'janelinha aberta da página: até 6, "Caderno com 18 · todas nas revisões", sem seta de voltar '+JSON.stringify(r));
await ev(()=>document.querySelector('.qndlg [data-act=qnw][data-d="-1"]').click());await W(120);await ev(()=>document.querySelector('.qndlg [data-act=qnw][data-d="-1"]').click());await W(120);
await ev(()=>document.querySelector('.qndlg [data-act=qnx]').click());await W(250);ok(await ev(()=>!document.querySelector('.qndlg')&&document.querySelector('.srvc .srqcad .qnb').textContent==='6'),'fechar sem salvar não muda o número');
await ev(()=>document.querySelector('.srvc .srqcad .qnb').click());await W(250);const el=await ev(()=>{const e=document.querySelector('.qnwin');e.value='4';e.dispatchEvent(new Event('change',{bubbles:true}));return 1});await W(150);
await ev(()=>document.querySelector('.qndlg [data-act=qnok]').click());await W(250);
r=await ev(()=>{const b=document.querySelector('.srvc .srqcad .qnb');return {n:b.textContent,on:b.classList.contains('on'),t:b.title}});ok(r.n==='4'&&r.on&&/Padrão: 6/.test(r.t),'digitar 4 e Salvar: a linha mostra 4 em destaque, com o padrão na dica '+JSON.stringify(r));
/* Resolver: 4 questões; 3 certas */
await ev(()=>document.querySelector('.srvc .srqcad [data-act=srqgo]').click());await W(300);let n=await ev(()=>ui.qz?ui.qz.ids.length:0);ok(n===4,'Resolver abre as 4 escolhidas '+n);
const A=async(n,wr)=>{for(let i=0;i<n;i++){await ev(k=>qAns(k),i<wr?'E':'C');await W(40);await ev(()=>document.querySelector('.qznav [data-act=qnext]').click());await W(50)}};
await A(n,1);r=await ev(()=>({rv:qzTy(ui.qz),k:(S.qh||{})[ui.qz.cad]&&S.qh[ui.qz.cad].slice(-1)[0]}));ok(r.rv==='rv'&&r.k&&r.k.k==='ss'&&r.k.p===0,'Desempenho do caderno: "1ª revisão por sessões" '+JSON.stringify(r.k));
ok(await ev(()=>!(S.qnow||{})[Object.keys(S.qnow||{})[0]]),'ao terminar, o número volta ao padrão');
r=await ev(sid=>srTodo(sid).flatMap(t=>t.its.map(z=>(z.l.title||z.l.name||'')+':'+srIsMk(z.k))).join(),D.sid);ok(r==='Aula de crase:true,Aula de regência:false','resolver o caderno marca sozinho a aula da sessão dele, não a da outra '+r);
await ev(()=>{ui.qz=null;render()});await W(200);
/* janela Registrar: placar; número clicável aberto dela volta para ela */
await ev(sid=>{S.srMk={};srTodo(sid).forEach(t=>t.its.forEach(z=>S.srMk[z.k]=true));ui.srreg=sid;render()},D.sid);await W(350);
r=await ev(()=>((document.querySelector('#modal [data-f=srreg] .srqcad')||{}).textContent||'').replace(/\s+/g,' '));ok(/✓ 3\/4 · 75%/.test(r)&&/Refazer/.test(r),'janela Registrar: placar ✓ 3/4 · 75% e Refazer '+JSON.stringify(r));
await p.screenshot({path:`saida/qzrvs-registrar-${w}.png`});
await x.submit('#modal form[data-f=srreg]');await W(300);
r=await ev(c=>({rec:S.sessions.filter(x=>x.qtipo==='s').map(x=>({ac:x.ac,tq:x.tq,p:x.qpart,rid:String(x.rid).slice(0,3)})),pd:(qPdOf(qcM(c),'s')[0]||[]).length,qd:Object.keys(S.srqd||{}).length}),D.cid);
ok(r.rec.length===1&&r.rec[0].ac===3&&r.rec[0].tq===4&&r.rec[0].p===0&&r.rec[0].rid==='sr-'&&r.pd===6&&!r.qd,'registrar: um registro 3/4 da 1ª parte no ponto da revisão; a parte fica fixa com as 6 '+JSON.stringify(r));
/* caderno: seção Revisões com o grupo da revisão por sessões, sem o da revisão por questões (desligada) */
await ev(c=>{tab='qz';ui.qcad=c;render()},D.cid);await W(300);
r=await ev(()=>{const s=document.querySelector('.qzrv');return s?{t:s.textContent.replace(/\s+/g,' '),h:[...s.querySelectorAll('.qzsh4')].map(e=>e.textContent)}:null});
ok(r&&r.h.join()==='Revisão por sessões'&&/3\/4 ✓/.test(r.t)&&!/desligada/.test(r.t),'caderno: só o grupo "Revisão por sessões", com 3/4 ✓ na 1ª '+JSON.stringify(r));
/* desfazer solta a parte */
await ev(()=>{tab='rev';render()});await W(200);await ev(()=>document.querySelector('[data-act=rvt][data-id=sessoes]').click());await W(250);
await ev(()=>document.querySelector('[data-act=srundo]').click());await W(250);await ev(()=>{const b=document.querySelector('#ask [data-act=askok],.ask [data-act=askyes],[data-act=askok]');b&&b.click()});await W(300);
r=await ev(c=>({rec:S.sessions.filter(x=>x.qtipo==='s').length,pd:Object.keys(qPdOf(qcM(c),'s')).length,ln:!!document.querySelector('.srsc .srqcad')}),D.cid);ok(r.rec===0&&r.pd===0&&r.ln,'Desfazer revisão: o registro sai, a parte volta a pendente e a linha reaparece '+JSON.stringify(r));
/* janelinha aberta da janela Registrar: ← volta; X fecha as duas */
await ev(sid=>{S.srMk={};srTodo(sid).forEach(t=>t.its.forEach(z=>S.srMk[z.k]=true));ui.srreg=sid;render()},D.sid);await W(350);
await ev(()=>document.querySelector('#modal [data-f=srreg] .qnb').click());await W(300);
r=await ev(()=>({q:!!document.querySelector('.qndlg [data-act=qnback].cback'),hid:!!document.querySelector('#modal .qnhid'),vis:[...document.querySelectorAll('#modal .dlg')].filter(d=>d.getClientRects().length).map(d=>d.getAttribute('aria-label'))}));
ok(r.q&&r.hid&&r.vis.join()==='Quantas resolver agora','da janela Registrar: a janelinha toma o lugar dela, com ← '+JSON.stringify(r));
await p.screenshot({path:`saida/qzrvs-janelinha-${w}.png`});
await ev(()=>document.querySelector('.qndlg [data-act=qnback]').click());await W(300);ok(await ev(()=>!document.querySelector('.qndlg')&&!!document.querySelector('#modal [data-f=srreg]')&&!document.querySelector('#modal .qnhid')),'← volta para a janela Registrar');
await ev(()=>document.querySelector('#modal [data-f=srreg] .qnb').click());await W(300);await ev(()=>document.querySelector('.qndlg [data-act=qnx]').click());await W(400);
ok(await ev(()=>!document.querySelector('#modal .dlg')&&!ui.srreg),'X fecha a janelinha e a janela Registrar');
await ev(()=>{const e=document.querySelector('.srsc .srqcad .qnb')||document.querySelector('.srqcad .qnb');e.click()});await W(300);await ev(()=>document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})));await W(300);ok(await ev(()=>!document.querySelector('.qndlg')),'Esc fecha a janelinha');
/* resolver de novo (6, 2 erradas) e registrar; duas sessões novas: a 2ª parte com as 2 que voltaram */
await ev(()=>document.querySelector('.srsc .srqcad [data-act=srqgo]').click());await W(300);n=await ev(()=>ui.qz.ids.length);await A(n,2);await ev(()=>{ui.qz=null;render()});await W(200);
await ev(sid=>{S.srMk={};srTodo(sid).forEach(t=>t.its.forEach(z=>S.srMk[z.k]=true));ui.srreg=sid;render()},D.sid);await W(300);await x.submit('#modal form[data-f=srreg]');await W(300);
await ev(()=>{window.__st('a3',0,'Aula 3');window.__st('a4',0,'Aula 4');save();render()});await W(250);
r=await ev(sid=>{const U=srQ(sid);return {u:U.map(u=>({i:u.i,n:u.ids.length,b:u.back})),t:((document.querySelector('.srsc .srqcad')||{}).textContent||'').replace(/\s+/g,' ')}},D.sid);
ok(r.u.length===1&&r.u[0].i===1&&r.u[0].n===8&&r.u[0].b===2&&/8 questões\s*·?\s*2 voltaram/.test(r.t),'vez seguinte: 2ª parte, 6 + as 2 erradas, "8 questões · 2 voltaram" '+JSON.stringify(r));
/* pular descarta o placar */
await ev(()=>document.querySelector('.srsc .srqcad [data-act=srqgo]').click());await W(300);n=await ev(()=>ui.qz.ids.length);await A(n,0);await ev(()=>{ui.qz=null;render()});await W(200);
ok(await ev(()=>Object.keys(S.srqd||{}).length===1),'placar guardado até registrar');
await ev(sid=>{const b=document.querySelector(`[data-act=srskip][data-id="${sid}"]`);if(b)b.click();else{tab='ciclo';render();document.querySelector(`[data-act=srskip][data-id="${sid}"]`).click()}},D.sid);await W(250);await ev(()=>{const b=document.querySelector('[data-act=askok]');b&&b.click()});await W(250);
ok(await ev(()=>!Object.keys(S.srqd||{}).length&&!S.sessions.some(x=>x.qtipo==='s'&&x.qpart===1)),'Pular revisão descarta o placar e não registra a parte');
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
