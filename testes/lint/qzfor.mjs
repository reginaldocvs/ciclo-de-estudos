/* Filtro de origem (extraídas e criadas) e Ver questões:
   - caderno: Todas · Extraídas · Criadas na linha do Resolver só com as duas; a escolha muda a lista, o número, o Resolver tudo e o ▶ do assunto; volta a Todas ao sair;
   - Montar simulado: linha Origem; "de N" e o simulado montado só com a origem escolhida;
   - caderno de erros: filtro Origem;
   - Ver questões (no lugar de Excluir questões; sem Copiar JSON no Editar caderno): filtro, Marcar todas só das que aparecem, trocar o filtro desmarca as escondidas,
     ícones de copiar e excluir na linha do Marcar todas (só com marcadas; copia numeradas de 1), tocar no texto abre Editar questão por cima e volta à lista; no caderno de erros, o ícone de tirar (a original fica; Desfazer);
   - Editar questão: campo Gabarito; fora do Resolver recalcula a última resposta; no Resolver, a da bateria;
   - Extraída/Criada e o nível só depois de responder, e a origem só quando a bateria mistura as duas.
   Uso: node lint/qzfor.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qa;delete S0.qnow;delete S0.qerr;S0.qfim={cad:false};
const TP=['Fonologia','Acentuação','Sintaxe'];
const Q=(n,pre,org)=>Array.from({length:n},(_,i)=>({numero:i+1,disciplina:'Português',topico:TP[i%3],tipo:'CE',nivel:'médio',enunciado:`${pre} ${i+1} sobre ${TP[i%3].toLowerCase()}.`,gabarito:i%2?'E':'C',origem:org?org:(i%3?'criada':'extraida')}));
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const D=await ev((j1,j2)=>{const s=current(),S2=S.subjects.filter(z=>!z.of&&z.id!==s.id)[0],mk2=(nome,subj,txt)=>{const P=qPrev({txt}),id=uid();qcL().push({id,subj,nome,n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});return id};
 const a=mk2('Misto',s.id,j1),u=mk2('Só criadas',S2.id,j2);const o=qLoad(a);o.qs.slice(0,6).forEach(q=>{qErr().q[a+'|'+q.id]={m:1,d:today()}});qErrSync();
 tab='qz';ui.qcad=a;save();render();return {a,u,err:qErrM().id,or:o.qs.map(q=>qOr(q)).join('')}},JSON.stringify(Q(12,'Afirmação')),JSON.stringify(Q(4,'Proposição','criada')));
ok(D.or==='xccxccxccxcc','12 questões: 4 extraídas e 8 criadas '+D.or);
/* ===== caderno */
const cad=()=>ev(()=>({seg:[...document.querySelectorAll('[data-act=qcor]')].map(b=>b.textContent+(b.classList.contains('on')?'*':'')).join(','),n:(document.querySelector('.qzsh')||{}).textContent,qn:(document.querySelector('.qzqn')||{}).textContent,g:[...document.querySelectorAll('.qzgn')].map(e=>e.textContent).join(',')}));
let r=await cad();ok(r.seg==='Todas*,Extraídas,Criadas'&&r.n==='Questões (12)'&&/12/.test(r.qn),'caderno misto: Todas · Extraídas · Criadas, em Todas '+JSON.stringify(r));
await x.act('qcor','x');r=await cad();ok(r.seg==='Todas,Extraídas*,Criadas'&&r.n==='Questões (4)'&&/4/.test(r.qn)&&r.g==='','Extraídas: lista e número com 4 (todas de um assunto: lista sem grupos) '+JSON.stringify(r));
await ev(a=>document.querySelector('[data-act=qall][data-id="'+a+'"]').click(),D.a);await W(300);
r=await ev(()=>{const z=ui.qz,o=qLoad(z.cad);return z.ids.map(id=>qOr(o.qs.find(q=>q.id===id))).join('')});ok(r==='xxxx','Resolver tudo: só as 4 extraídas '+r);
await ev(()=>{ui.qz=null;render()});await W(200);
await x.act('qcor','c');await ev(()=>document.querySelector('[data-act=qsubgo]').click());await W(300);
r=await ev(()=>{const z=ui.qz,o=qLoad(z.cad);return z.ids.map(id=>{const q=o.qs.find(q=>q.id===id);return qOr(q)+q.tp[0]}).join(',')});ok(r&&r.split(',').every(t=>t[0]==='c')&&r.split(',').length===4,'▶ do assunto com Criadas: só as criadas dele '+r);
await ev(()=>{ui.qz=null;render()});await x.act('qback');await ev(a=>{document.querySelector('[data-act=qopen][data-id="'+a+'"]').click()},D.a);await W(250);
r=await cad();ok(r.seg==='Todas*,Extraídas,Criadas'&&r.n==='Questões (12)','sair e voltar: volta a Todas '+JSON.stringify(r));
await x.act('qback');await ev(u=>document.querySelector('[data-act=qopen][data-id="'+u+'"]').click(),D.u);await W(250);
ok(await ev(()=>!document.querySelector('[data-act=qcor]')),'caderno só de criadas: sem a linha de origem');
await x.act('qback');
/* ===== simulado */
await x.act('qsim');await W(250);
await ev(()=>{document.querySelectorAll('[name=qsn]').forEach(e=>{e.value='3';e.dispatchEvent(new Event('input',{bubbles:true}))})});
r=await ev(()=>({or:[...document.querySelectorAll('[data-act=qsimor]')].map(b=>b.textContent).join(','),d:[...document.querySelectorAll('.qsimd')].map(e=>e.textContent).join(',')}));
ok(r.or==='Todas,Extraídas,Criadas'&&r.d==='de 12,de 4','Montar simulado: linha Origem; "de 12" e "de 4" em Todas '+JSON.stringify(r));
await x.act('qsimor','x');r=await ev(()=>[...document.querySelectorAll('.qsimd')].map(e=>e.textContent).join(','));ok(r==='de 4','Só extraídas: só a disciplina com extraídas, "de 4" '+r);
await x.submit('#modal form[data-f=qsim]');await W(400);
r=await ev(()=>{const m=qcL().find(c=>c.sim),o=qLoad(m.id);return o.qs.map(q=>qOr(q)).join('')});ok(r==='xxx','o simulado montado tem só extraídas (3) '+r);
/* ===== caderno de erros */
await ev(e=>{ui.qcad=e;render()},D.err);await W(200);await x.pick('qefo','c');
r=await ev(e=>qCadQs(e).map(q=>qOr(q)).join(''),D.err);ok(r==='cccc','caderno de erros: filtro Origem › Criadas deixa só as criadas '+r);
await x.act('qefx');r=await ev(e=>qCadQs(e).length,D.err);ok(r===6,'Limpar filtros volta às 6');
/* ===== Ver questões */
await ev(a=>{ui.qcad=a;const m=qcM(a);ui.qed={id:a,nome:m.nome,ses:''};render()},D.a);await W(250);
r=await ev(()=>({cp:!!document.querySelector('#modal [data-act=qcopy]'),v:(document.querySelector('#modal [data-act=qdxgo]')||{}).textContent}));ok(!r.cp&&r.v==='Ver questões','Editar caderno: "Ver questões", sem Copiar JSON '+JSON.stringify(r));
await x.act('qdxgo');await W(250);
const ver=()=>ev(()=>({t:(document.querySelector('#modal .chead h2')||{}).textContent,n:document.querySelectorAll('#modal [data-qdx]').length,c:(document.querySelector('.qdxc')||{}).textContent,b:[...document.querySelectorAll('.qdxic button')].map(e=>e.getAttribute('aria-label')).join(','),sub:[...document.querySelectorAll('.qdxt .qdxtm')].slice(0,3).map(e=>[...e.children].map(c=>c.textContent).join(' · ')).join('|')}));
r=await ver();ok(r.t==='Ver questões'&&r.n===12&&r.c==='0 de 12 marcadas'&&r.b==='','Ver questões: 12, nada marcado, sem os ícones '+JSON.stringify(r));
ok(r.sub==='Fonologia · Extraída|Acentuação · Criada|Sintaxe · Criada','em Todas, a linha cinza mostra o assunto e a origem '+r.sub);
await x.act('qdxor','c');r=await ver();ok(r.n===8&&r.c==='0 de 8 marcadas'&&!/Criada|Extraída/.test(r.sub),'Criadas: 8, sem a origem na linha cinza '+JSON.stringify(r));
await ev(()=>{const a=document.querySelector('#modal [data-qdxall]');a.checked=true;a.dispatchEvent(new Event('change',{bubbles:true}))});await W(150);
r=await ver();ok(r.c==='8 de 8 marcadas'&&r.b==='Copiar as 8 marcadas,Excluir as 8 marcadas','Marcar todas marca só as 8 que aparecem '+JSON.stringify(r));
await x.act('qdxor','x');r=await ev(()=>({sel:ui.qdx.sel.length,c:(document.querySelector('.qdxc')||{}).textContent}));ok(r.sel===0&&r.c==='0 de 4 marcadas','trocar para Extraídas desmarca as criadas escondidas '+JSON.stringify(r));
await x.act('qdxor','all');
await ev(()=>{const L=[...document.querySelectorAll('#modal [data-qdx]')];[1,4].forEach(i=>L[i].click())});await W(150);
await ev(()=>{window.__cp=null;navigator.clipboard.writeText=t=>{window.__cp=t;return Promise.resolve()}});await x.act('qdxcp');await W(300);
r=await ev(()=>{const L=JSON.parse(window.__cp||'[]');return {n:L.map(q=>q.numero).join(),e:L.map(q=>q.enunciado).join('|'),t:(document.querySelector('#undo')||document.querySelector('.toast')||{}).textContent,open:!!ui.qdx,sel:ui.qdx&&ui.qdx.sel.length}});
ok(r.n==='1,2'&&r.e==='Afirmação 2 sobre acentuação.|Afirmação 5 sobre acentuação.'&&/2 questões copiadas/.test(r.t||'')&&r.open&&r.sel===2,'Copiar: só as 2 marcadas, numeradas 1 e 2; a lista fica aberta e marcada '+JSON.stringify(r));
/* tocar no texto abre Editar questão por cima; Gabarito recalcula a última resposta */
await ev(a=>{const q=qLoad(a).qs[1];S.qa=S.qa||{};(S.qa[a]=S.qa[a]||{})[q.id]=[{d:today(),r:'C',ok:false}]},D.a);
await ev(()=>document.querySelectorAll('#modal [data-act=qdxed]')[1].click());await W(300);
r=await ev(()=>({eq:!!document.querySelector('.qeqdlg'),dx:!!ui.qdx,g:[...document.querySelectorAll('.qgab label')].map(l=>l.textContent+(l.classList.contains('on')?'*':'')).join(','),flag:/bandeira/.test((document.querySelector('.qeqdlg')||{}).textContent||'')}));
ok(r.eq&&r.dx&&r.g==='Certo,Errado*'&&!r.flag,'tocar no texto: Editar questão por cima da lista, Gabarito em Errado, sem a nota da bandeira '+JSON.stringify(r));
await ev(()=>{document.querySelector('.qgab input[value=C]').click();document.querySelector('.qeqdlg [name=qen]').value='Afirmação 2 editada.'});await x.submit('#modal form[data-f=qeq]');await W(300);
r=await ev(a=>{const q=qLoad(a).qs[1];return {en:q.en,gf:q.gf,ok:S.qa[a][q.id].map(e=>e.ok).join(),eq:!!ui.qeq,dx:!!ui.qdx,row:(document.querySelectorAll('#modal .qdxt')[1]||{}).textContent||'',t:(document.querySelector('#undo')||{}).textContent}},D.a);
ok(r.en==='Afirmação 2 editada.'&&r.gf==='C'&&r.ok==='true'&&!r.eq&&r.dx&&/editada/.test(r.row)&&/gabarito corrigido/.test(r.t||''),'salvar: texto e gabarito mudam, a última resposta vira acerto, volta à lista já atualizada '+JSON.stringify(r));
await ev(()=>document.querySelectorAll('#modal [data-act=qdxed]')[1].click());await W(250);
r=await ev(()=>(document.querySelector('.qeqdlg .qgab+.qzhint')||{}).textContent);ok(/Corrigido por você; no arquivo era Errado/.test(r||''),'reaberta: "Corrigido por você; no arquivo era Errado" '+r);
await ev(()=>document.querySelector('.qeqdlg [data-act=qeqx]').click());await W(200);
/* Excluir as marcadas (2: a 2 e a 5) */
await x.act('qdxok');await W(350);r=await ev(a=>({n:qLoad(a).qs.length,qed:!!ui.qed,t:(document.querySelector('#undo')||{}).textContent}),D.a);
ok(r.n===10&&r.qed&&/2 questões excluídas/.test(r.t||''),'Excluir (2): saem as 2, volta ao Editar caderno '+JSON.stringify(r));
/* Ver questões no caderno de erros: Tirar daqui */
await ev(e=>{ui.qed={id:e,nome:'',ses:''};render()},D.err);await W(250);await x.act('qdxgo');await W(250);
await ev(()=>{const L=[...document.querySelectorAll('#modal [data-qdx]')];L[0].click()});await W(150);
r=await ev(()=>({n:document.querySelectorAll('#modal [data-qdx]').length,b:[...document.querySelectorAll('.qdxic button')].map(e=>e.getAttribute('aria-label')).join(',')}));ok(r.b==='Copiar a marcada,Tirar a marcada do caderno de erros','caderno de erros: ícones de copiar e de tirar (sem Excluir) '+JSON.stringify(r));
const ne=r.n;await x.act('qdxout');await W(350);
r=await ev(e=>({n:qLoad(e).qs.length,t:(document.querySelector('#undo')||{}).textContent}),D.err);ok(r.n===ne-1&&/Questão tirada do caderno de erros/.test(r.t||''),'Tirar daqui: sai do caderno de erros '+JSON.stringify(r));
r=await ev(a=>qLoad(a).qs.length,D.a);ok(r===10,'a original continua no caderno dela');
await ev(()=>document.querySelector('#undo button,#undo [data-act]').click());await W(350);r=await ev(e=>qLoad(e).qs.length,D.err);ok(r===ne,'Desfazer devolve ao caderno de erros '+r);
/* ===== Resolver: nível e origem só depois de responder */
await ev(a=>{ui.qed=ui.qdx=null;ui.qcad=a;render();const o=qLoad(a);qzOpen({cad:a,ids:o.qs.map(q=>q.id),i:0,res:{},fix:false,at:1})},D.a);await W(300);
const meta=()=>ev(()=>(document.querySelector('.qzd .qzmeta')||{}).innerText||'');
r=await meta();ok(!/Médio|médio|Extraída|Criada|Nível/.test(r),'antes de responder: sem nível e sem origem '+JSON.stringify(r));
await ev(()=>qAns('C'));await W(250);r=await meta();ok(/Médio/.test(r)&&/Extraída/.test(r),'respondida: "Médio" e "Extraída" '+JSON.stringify(r));
/* Gabarito pelo Editar questão no Resolver: recalcula a resposta da bateria */
await ev(()=>{document.querySelector('[data-act=qfix]').click()});await W(150);await ev(()=>document.querySelector('[data-act=qeqgo]').click());await W(250);
await ev(()=>document.querySelector('.qgab input[value=E]').click());await x.submit('#modal form[data-f=qeq]');await W(300);
r=await ev(()=>{const z=ui.qz,id=z.ids[0],q=qLoad(z.cad).qs.find(x=>x.id===id),A=S.qa[z.cad][id];return {res:z.res[id].ok,last:A[A.length-1].ok,gf:q.gf,fb:(document.querySelector('.qzfb')||{}).textContent||''}});
ok(r.res===false&&r.last===false&&r.gf==='E'&&/errou/i.test(r.fb),'no Resolver: gabarito para Errado, a resposta C vira erro na bateria e no registro '+JSON.stringify({res:r.res,last:r.last,gf:r.gf}));
await ev(u=>{ui.qz=null;render();const o=qLoad(u);qzOpen({cad:u,ids:o.qs.map(q=>q.id),i:0,res:{},fix:false,at:1})},D.u);await W(250);
await ev(()=>qAns('C'));await W(250);r=await meta();ok(/Médio/.test(r)&&!/Criada|Extraída/.test(r),'bateria só de criadas: sem a marca de origem '+JSON.stringify(r));
await ev(()=>{ui.qz=null;render()});
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();console.log(bad?`${bad} falhas`:'qzfor OK');process.exit(bad?1:0);
