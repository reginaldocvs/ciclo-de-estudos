/* Excluir lá também: a mesma questão em outros cadernos do plano.
   - Copiar JSON leva id_app; colar guarda (q.lk) e liga as duas, mesmo com o texto editado depois;
   - o mesmo texto (JSON do Gemini colado duas vezes) também liga; o caderno de erros, o simulado e o próprio caderno ficam de fora;
   - Editar questão mostra "Também está em …" com a caixa desmarcada; desmarcada, só sai daqui; marcada, sai de todos, com um Desfazer só;
   - lista Excluir questões: a linha e a caixa; o caderno que fica vazio sai junto.
   Uso: node lint/qztw.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qa;delete S0.qnow;delete S0.qerr;S0.qfim={cad:false};
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const J=JSON.stringify(['Primeira afirmação.','Segunda afirmação.','Terceira afirmação.','Quarta afirmação.'].map((t,i)=>({numero:i+1,tipo:'CE',topico:'T',enunciado:t,gabarito:'C'})));
const D=await ev(j=>{const s=current(),mk2=(nome,subj,txt)=>{const P=qPrev({txt}),id=uid();qcL().push({id,subj,nome,n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});return id};
 const a=mk2('Original',s.id,j),r=mk2('Colado de novo',QAV,j),ex=qExport(a),c=mk2('Cópia',QAV,JSON.stringify(ex));const oc=qLoad(c);oc.qs[2].en='Texto editado.';qSave(c,oc);
 const one=mk2('Só uma',QAV,JSON.stringify([JSON.parse(j)[3]]));
 qErrTog(a,qLoad(a).qs[2]);qErrSync();tab='qz';ui.qcad=a;save();render();return {a,r,c,one,lk:qLoad(c).qs.map(q=>q.lk),ids:qLoad(a).qs.map(q=>q.id),ex:ex[0].id_app}},J);
ok(D.ex===D.ids[0]&&D.lk.join()===D.ids.join(),'Copiar JSON leva id_app e colar guarda o código da questão de origem '+JSON.stringify({ex:D.ex,lk:D.lk}));
let r=await ev(d=>{const o=qLoad(d.a);return qTwins(d.a,[o.qs[2]]).map(t=>t.c.nome+':'+t.ids.length)},D);
ok(r.join()==='Colado de novo:1,Cópia:1','acha a mesma questão pelo texto e pelo código (com o texto editado), sem o caderno de erros '+JSON.stringify(r));
const open1=async i=>{await ev(([a,i])=>{ui.qed=null;ui.qdx=null;const o=qLoad(a);qzOpen({cad:a,ids:o.qs.map(q=>q.id),i,res:{},fix:false});qAns('C');ui.qeq={cad:a,id:ui.qz.ids[i]};render()},[D.a,i]);await W(250)};
await open1(2);
r=await ev(()=>{const t=document.querySelector('.qeqtw');return t?{t:t.textContent,ck:t.querySelector('[data-qtw]').checked}:null});
ok(r&&/Também está em “Colado de novo” e “Cópia”/.test(r.t)&&!r.ck,'Editar questão: "Também está em “Colado de novo” e “Cópia”", caixa desmarcada '+JSON.stringify(r));
await ev(()=>document.querySelector('[data-act=qqdel]').click());await W(300);
r=await ev(d=>({a:qLoad(d.a).qs.length,r:qLoad(d.r).qs.length,c:qLoad(d.c).qs.length,t:(document.querySelector('#undo')||{}).textContent}),D);
ok(r.a===3&&r.r===4&&r.c===4&&/^Questão excluída \(saiu também do caderno de erros\)/.test(r.t),'desmarcada: só sai daqui (e do caderno de erros) '+JSON.stringify(r));
await ev(()=>doUndo());await W(250);
await open1(2);await ev(()=>{const c=document.querySelector('[data-qtw]');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))});await ev(()=>document.querySelector('[data-act=qqdel]').click());await W(300);
r=await ev(d=>({a:qLoad(d.a).qs.length,r:qLoad(d.r).qs.length,c:qLoad(d.c).qs.length,ce:qLoad(d.c).qs.some(q=>q.en==='Texto editado.'),t:(document.querySelector('#undo')||{}).textContent}),D);
ok(r.a===3&&r.r===3&&r.c===3&&!r.ce&&/saiu também de “Colado de novo”, de “Cópia” e do caderno de erros/.test(r.t),'marcada: sai de todos, com o aviso '+JSON.stringify(r));
await ev(()=>doUndo());await W(250);
ok(await ev(d=>qLoad(d.a).qs.length===4&&qLoad(d.r).qs.length===4&&qLoad(d.c).qs.length===4,D),'um Desfazer volta os três cadernos');
/* lista Excluir questões: a 4ª está também em "Só uma" (que fica vazio e sai) */
await ev(a=>{ui.qz=null;ui.qeq=null;const m=qcM(a);ui.qed={id:a,nome:m.nome,ses:''};render()},D.a);await W(250);await ev(()=>document.querySelector('[data-act=qdxgo]').click());await W(250);
ok(await ev(()=>!document.querySelector('.qdxft .qeqtw')),'sem marcada, sem a linha');
await ev(()=>{const L=[...document.querySelectorAll('[data-qdx]')];L[3].checked=true;L[3].dispatchEvent(new Event('change',{bubbles:true}))});await W(150);
r=await ev(()=>(document.querySelector('.qdxft .qeqtw')||{}).textContent||'');
ok(/A marcada também está em “Colado de novo”, “Cópia” e “Só uma”/.test(r),'uma marcada: "A marcada também está em …" '+JSON.stringify(r));
await ev(()=>{const c=document.querySelector('[data-qtwx]');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))});await ev(()=>document.querySelector('[data-act=qdxok]').click());await W(300);
r=await ev(d=>({a:qLoad(d.a).qs.length,r:qLoad(d.r).qs.length,one:!!qcM(d.one),t:(document.querySelector('#undo')||{}).textContent}),D);
ok(r.a===3&&r.r===3&&!r.one&&/saiu também de “Colado de novo”, de “Cópia” e de “Só uma”/.test(r.t),'pela lista, com a caixa: sai de todos, e o caderno que fica vazio sai junto '+JSON.stringify(r));
await ev(()=>doUndo());await W(250);
ok(await ev(d=>!!qcM(d.one)&&qLoad(d.one).qs.length===1,D),'Desfazer volta o caderno que tinha saído');
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
