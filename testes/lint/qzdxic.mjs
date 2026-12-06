/* Ver questões: ícones de copiar e excluir (ou tirar) na linha do Marcar todas.
   - sem marcadas, sem ícones; com marcadas, copiar e excluir, com o nome dizendo quantas;
   - com todas, a lixeira fica vermelha e diz que o caderno sai junto (aviso logo abaixo);
   - no caderno de erros e no simulado, tirar no lugar de excluir;
   - a linha: "Marcar todas" nunca quebra por dentro; caixa, texto e ícones começam na mesma linha; a contagem desce inteira se faltar espaço;
   - os ícones funcionam (copiar e tirar com Desfazer).
   Uso: node lint/qzdxic.mjs [largura=320] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||320);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.qerr;
const Q=JSON.stringify(Array.from({length:8},(_,i)=>({numero:i+1,disciplina:'Português',topico:['Crase','Sintaxe'][i%2],tipo:'CE',enunciado:`Afirmação ${i+1} sobre o assunto.`,gabarito:'C',origem:i%2?'criada':'extraida'})));
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const id=await ev(q=>{const P=qPrev({txt:q}),id=uid();qcL().push({id,subj:current().id,nome:'Aulas 01-02',n:8,ce:8,me:0,d:today()});qSave(id,{qs:P.qs});P.qs.slice(0,3).forEach(z=>{qErr().q[id+'|'+z.id]={m:1,d:today()}});qErrSync();tab='qz';ui.qcad=id;ui.qdx={id,sel:[]};save();render();return id},Q);
await W(300);
const ic=()=>ev(()=>[...document.querySelectorAll('#modal .qdxic button')].map(e=>e.getAttribute('aria-label')+(e.classList.contains('bad')?'!':'')).join(','));
const lay=()=>ev(()=>{const bar=document.querySelector('#modal .qdxbar'),bx=bar.querySelector('[data-qdxall]').getBoundingClientRect(),t=bar.querySelector('.cspn').getBoundingClientRect(),c=bar.querySelector('.qdxc'),B=[...bar.querySelectorAll('.qdxic button')].map(e=>e.getBoundingClientRect());
 return {tl:t.height<30,cl:c.getClientRects().length===1&&c.getBoundingClientRect().height<30,top:B.every(r=>r.top<bx.bottom&&r.bottom>bx.top),box:Math.abs(bx.top-t.top)<8,in:bar.getBoundingClientRect().right<=innerWidth}});
ok(await ic()==='','sem marcadas, sem ícones');
/* filtro Assunto: um item por grupo, com a contagem; filtra a lista; a marca de fora some; "todas" do filtro não exclui o caderno */
const rows=()=>ev(()=>document.querySelectorAll('#modal [data-qdx]').length);
await ev(()=>document.querySelector('#modal .sfb[data-id=qdxtp]').click());await W(150);
const op=await ev(()=>[...document.querySelectorAll('#modal [data-act=spick][data-id^="qdxtp:"]')].map(e=>e.textContent.trim()));
ok(op.length===3&&op[0]==='Todos os assuntos'&&op.some(t=>/^Crase \(4\)$/.test(t))&&op.some(t=>/^Sintaxe \(4\)$/.test(t)),'Assunto: Todos os assuntos e um item por grupo, com quantas '+JSON.stringify(op));
await ev(()=>document.querySelector('#modal .sfb[data-id=qdxtp]').click());await W(100);
await ev(()=>[...document.querySelectorAll('#modal [data-qdx]')].slice(0,2).forEach(c=>c.click()));await W(150);
await x.pick('qdxtp',String(op.slice(1).findIndex(t=>/^Crase/.test(t))));
let f=await ev(()=>({n:document.querySelectorAll('#modal [data-qdx]').length,c:document.querySelector('#modal .qdxc').textContent,t:[...document.querySelectorAll('#modal .qdxtm')].every(e=>/Crase/.test(e.textContent))}));
ok(f.n===4&&f.t&&f.c==='1 de 4 marcadas','Crase: só as 4 dela, e a marcada de Sintaxe sai da vista e desmarca '+JSON.stringify(f));
await ev(()=>document.querySelector('#modal [data-qdxall]').click());await W(150);
ok(await ic()==='Copiar as 4 marcadas,Excluir as 4 marcadas','todas do filtro: excluir sem levar o caderno '+await ic());
const L0=await ev(()=>{const r=document.querySelector('#modal .qdxf').getBoundingClientRect();return r.right<=innerWidth+.5});ok(L0,'a linha do filtro cabe na tela');
await x.pick('qdxtp','');await ev(()=>{ui.qdx.sel=[];render()});await W(150);
ok(await rows()===8,'Todos os assuntos volta a lista inteira');
await ev(()=>[...document.querySelectorAll('#modal [data-qdx]')].slice(0,2).forEach(c=>c.click()));await W(150);
ok(await ic()==='Copiar as 2 marcadas,Excluir as 2 marcadas','duas marcadas: copiar e excluir '+await ic());
let L=await lay();ok(L.tl&&L.cl&&L.top&&L.box&&L.in,'linha: "Marcar todas" e a contagem inteiros, caixa e ícones na primeira linha '+JSON.stringify(L));
await ev(()=>document.querySelector('#modal [data-qdxall]').click());await W(150);
ok(await ic()==='Copiar as 8 marcadas,Excluir as 8 marcadas e o caderno!','todas: lixeira vermelha que exclui o caderno junto '+await ic());
ok(await ev(()=>/caderno também será excluído/.test(document.querySelector('#modal .qdxbar+.qdxft').textContent)),'o aviso fica logo abaixo da linha');
L=await lay();ok(L.tl&&L.cl&&L.top&&L.box&&L.in,'linha com todas marcadas '+JSON.stringify(L));
/* copiar */
await ev(()=>{window.__cp=null;navigator.clipboard.writeText=t=>{window.__cp=t;return Promise.resolve()}});await x.act('qdxcp');await W(300);
ok(await ev(()=>{const j=JSON.parse(window.__cp||'[]');return j.length===8&&j[0].numero===1}),'copiar: as 8, numeradas de 1');
/* caderno de erros: tirar */
await ev(g=>{const m=qErrM();ui.qcad=m.id;ui.qerg=g;ui.qdx={id:m.id,sel:[]};render()},await ev(()=>current().id));await W(250);
ok(await ic()==='','caderno de erros, sem marcadas: sem ícones');
await ev(()=>document.querySelector('#modal [data-qdx]').click());await W(150);
ok(await ic()==='Copiar a marcada,Tirar a marcada do caderno de erros','caderno de erros: copiar e tirar, sem excluir '+await ic());
await ev(()=>document.querySelector('#modal [data-qdxall]').click());await W(150);
ok(await ic()==='Copiar as 3 marcadas,Tirar as 3 marcadas do caderno de erros','todas no caderno de erros: tirar não fica vermelho '+await ic());
L=await lay();ok(L.tl&&L.cl&&L.top&&L.box&&L.in,'linha no caderno de erros '+JSON.stringify(L));
await ev(()=>document.querySelector('#modal [data-qdxall]').click());await ev(()=>document.querySelector('#modal [data-qdx]').click());await W(150);
await ev(()=>document.querySelector('#modal [data-act=qdxout]').click());await W(350);
let r=await ev(()=>({n:qLoad(qErrM().id).qs.length,t:(document.querySelector('#undo')||{}).textContent||''}));ok(r.n===2&&/tirada do caderno de erros/.test(r.t),'tirar: sai do caderno de erros, com Desfazer '+JSON.stringify(r));
ok(await ev(o=>qLoad(o).qs.length===8,id),'a original continua no caderno dela');
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.slice(0,2).join(' | '));
await b.close();process.exit(bad?1:0);
