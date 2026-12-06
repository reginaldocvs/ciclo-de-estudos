/* Excluir questão:
   - Editar questão (pela bandeira) no caderno de origem: Excluir questão; sai do caderno, das respostas, das partes das revisões, do caderno de erros e do simulado;
     a bateria aberta segue sem ela; o aviso diz de onde mais saiu; Desfazer volta tudo; Refazer exclui de novo;
   - última questão: pede confirmação e exclui o caderno junto (Desfazer volta o caderno);
   - caderno de erros: Tirar (a origem fica) e Excluir de vez (sai da origem); simulado: Tirar (a origem e as respostas de lá ficam);
   - Editar caderno → Excluir questões: lista de marcar com todas; o botão diz quantas; com todas, exclui o caderno; volta ao Editar caderno;
   - placar de revisão já registrada não muda.
   Uso: node lint/qzdel.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qa;delete S0.qnow;delete S0.qerr;S0.qfim={rv:false,cad:false,err:false,sim:false};
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const CE=n=>JSON.stringify([...Array(n)].map((_,i)=>({numero:i+1,disciplina:'Direito Constitucional',topico:'Titularidade',tipo:'CE',enunciado:'Item '+(i+1)+' sobre titularidade.',gabarito:'C',origem:'criada',comentario:{por_que_certa:'Fundamento.'}})));
const D=await ev(j=>{const s=current();S.sel.subj=s.id;S.sel.groups=[{id:'g1',nt:'Titularidade',rows:[{id:'r1',kind:'aula',name:'Aula 02',link:''}]}];addSession(30);const k=S.sessions[S.sessions.length-1].ses,P=qPrev({txt:j}),id=uid();
 qcL().push({id,subj:s.of||s.id,ses:k,nome:'Titularidade',n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;save();render();return {cid:id,ids:P.qs.map(q=>q.id)}},CE(6));
await W(300);
/* respostas, caderno de erros (questão 3), simulado com as questões 1 a 3, parte 1 da revisão por questões feita e registrada */
const E=await ev(c=>{const o=qLoad(c);S.qa={[c]:{}};o.qs.forEach((q,i)=>S.qa[c][q.id]=[{d:today(),r:'C',ok:i%2===0}]);qErrTog(c,o.qs[2]);qErrSync();
 const sim=uid(),qs=o.qs.slice(0,3).map(q=>({...JSON.parse(JSON.stringify(q)),id:uid(),src:[c,q.id],sd:'Direito Constitucional'}));qcL().push({id:sim,subj:QAV,sim:1,nome:'Simulado',n:0,ce:0,me:0,d:today()});qSave(sim,{qs});
 const m=qcM(c),P=qPartsOf(c,'q');qPdSet(m,'q',0,P[0].slice());S.sessions.push({id:uid(),qcad:c,qpart:0,qtipo:'q',tq:P[0].length,ac:1,d:today(),subj:m.subj});save();return {err:qErrM().id,sim,p0:P[0].slice(),tq:P[0].length}},D.cid);
/* 1 excluir na origem, pela bateria: a questão 3 (está no caderno de erros e no simulado) */
const q3=D.ids[2];
await ev(([c,q])=>{const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(x=>x.id),i:2,res:{},fix:false});qAns('C');render()},[D.cid,q3]);await W(250);
await ev(()=>document.querySelector('[data-act=qfix]').click());await W(150);await ev(()=>document.querySelector('[data-act=qeqgo]').click());await W(250);
let r=await ev(()=>{const d=document.querySelector('.qeqdlg .qeqdel');return d?{t:d.textContent,b:[...d.querySelectorAll('button')].map(b=>b.dataset.act)}:null});
ok(r&&r.b.join()==='qqdel'&&/Excluir questão/.test(r.t)&&/revisões que faltam/.test(r.t),'Editar questão (origem): "Excluir questão" no pé, com a explicação '+JSON.stringify(r));
await ev(()=>document.querySelector('[data-act=qqdel]').click());await W(350);
r=await ev(([c,q,e,s])=>{const m=qcM(c),pd=Object.values(m.pd||{}).flat();return {n:qLoad(c).qs.length,has:qLoad(c).qs.some(x=>x.id===q),qa:!!(S.qa[c]||{})[q],err:qLoad(e).qs.some(x=>x.src&&x.src[1]===q),sim:qLoad(s).qs.some(x=>x.src&&x.src[1]===q),pd:pd.includes(q),z:ui.qz&&{n:ui.qz.ids.length,has:ui.qz.ids.includes(q)},dlg:!!document.querySelector('.qeqdlg'),toast:(document.querySelector('#undo')||{}).textContent||'',tq:S.sessions.find(x=>x.qcad===c).tq}},[D.cid,q3,E.err,E.sim]);
ok(r.n===5&&!r.has&&!r.qa&&!r.err&&!r.sim&&!r.pd&&!r.dlg,'a questão sai do caderno, das respostas, do caderno de erros, do simulado e das partes '+JSON.stringify(r));
ok(r.z&&r.z.n===5&&!r.z.has,'a bateria aberta segue sem ela '+JSON.stringify(r.z));
ok(/Questão excluída \(saiu também do caderno de erros e do simulado\)/.test(r.toast)&&/Desfazer/.test(r.toast),'aviso: "Questão excluída (saiu também do caderno de erros e do simulado)" com Desfazer '+JSON.stringify(r.toast));
ok(r.tq===E.tq,'o placar da revisão já registrada não muda');
await ev(()=>doUndo());await W(300);
r=await ev(([c,q,e,s])=>({n:qLoad(c).qs.length,qa:!!(S.qa[c]||{})[q],err:qLoad(e).qs.some(x=>x.src&&x.src[1]===q),sim:qLoad(s).qs.some(x=>x.src&&x.src[1]===q),pd:Object.values(qcM(c).pd||{}).flat().includes(q)}),[D.cid,q3,E.err,E.sim]);
ok(r.n===6&&r.qa&&r.err&&r.sim,'Desfazer volta a questão, as respostas, o caderno de erros e o simulado '+JSON.stringify(r));
await ev(()=>doRedo());await W(300);
ok(await ev(([c,q])=>!qLoad(c).qs.some(x=>x.id===q),[D.cid,q3]),'Refazer exclui de novo');
await ev(()=>doUndo());await W(200);
/* 2 caderno de erros: Tirar e Excluir de vez */
await ev(e=>{ui.qz=null;const o=qLoad(e);qzOpen({cad:e,ids:o.qs.map(x=>x.id),i:0,res:{},fix:false});qAns('C');ui.qeq={cad:e,id:ui.qz.ids[0]};render()},E.err);await W(250);
r=await ev(()=>{const d=document.querySelector('.qeqdlg .qeqdel');return d?{t:d.textContent,b:[...d.querySelectorAll('button')].map(b=>b.dataset.act)}:null});
ok(r&&r.b.join()==='qqout,qqvez'&&/Tirar do caderno de erros/.test(r.t)&&/Continua no caderno “Titularidade”/.test(r.t)&&/Sai também do caderno “Titularidade”/.test(r.t),'caderno de erros: Tirar e Excluir de vez, com o nome do caderno de origem '+JSON.stringify(r));
await ev(()=>document.querySelector('[data-act=qqout]').click());await W(300);
r=await ev(([c,q,e])=>({o:qLoad(c).qs.some(x=>x.id===q),err:qLoad(e).qs.length,in:qErrIn(qErr().q[c+'|'+q]),toast:(document.querySelector('#undo')||{}).textContent||''}),[D.cid,q3,E.err]);
ok(r.o&&r.err===0&&!r.in&&/tirada do caderno de erros/.test(r.toast),'Tirar do caderno de erros: a origem fica '+JSON.stringify(r));
await ev(()=>doUndo());await W(250);
await ev(e=>{ui.qz=null;const o=qLoad(e);qzOpen({cad:e,ids:o.qs.map(x=>x.id),i:0,res:{},fix:false});qAns('C');ui.qeq={cad:e,id:ui.qz.ids[0]};render()},E.err);await W(250);
await ev(()=>document.querySelector('[data-act=qqvez]').click());await W(300);
r=await ev(([c,q,e,s])=>({o:qLoad(c).qs.some(x=>x.id===q),err:qLoad(e).qs.length,sim:qLoad(s).qs.some(x=>x.src&&x.src[1]===q),toast:(document.querySelector('#undo')||{}).textContent||''}),[D.cid,q3,E.err,E.sim]);
ok(!r.o&&r.err===0&&!r.sim&&/excluída de vez/.test(r.toast),'Excluir de vez (caderno de erros): sai da origem e do simulado '+JSON.stringify(r));
await ev(()=>doUndo());await W(250);
/* 3 simulado: Tirar */
const s0=await ev(s=>qLoad(s).qs[0].src[1],E.sim);
await ev(s=>{ui.qz=null;const o=qLoad(s);qzOpen({cad:s,ids:o.qs.map(x=>x.id),i:0,res:{},fix:false});qAns('C');ui.qeq={cad:s,id:ui.qz.ids[0]};render()},E.sim);await W(250);
r=await ev(()=>[...document.querySelectorAll('.qeqdlg .qeqdel button')].map(b=>b.textContent));
ok(r.join('|')==='Tirar do simulado|Excluir de vez','simulado: Tirar do simulado e Excluir de vez '+JSON.stringify(r));
await ev(()=>document.querySelector('[data-act=qqout]').click());await W(300);
r=await ev(([c,q,s])=>({o:qLoad(c).qs.some(x=>x.id===q),sim:qLoad(s).qs.length,qa:!!(S.qa[c]||{})[q]}),[D.cid,s0,E.sim]);
ok(r.o&&r.sim===2&&r.qa,'Tirar do simulado: a origem e as respostas dela ficam '+JSON.stringify(r));
/* 4 última questão: confirmação e o caderno junto */
const U=await ev(()=>{ui.qz=null;const id=uid(),o=qLoad(qcL().find(c=>c.nome==='Titularidade').id);qcL().push({id,subj:QAV,nome:'Uma só',n:1,ce:1,me:0,d:today()});qSave(id,{qs:[{...JSON.parse(JSON.stringify(o.qs[0])),id:'u1'}]});qzOpen({cad:id,ids:['u1'],i:0,res:{},fix:false});qAns('C');ui.qeq={cad:id,id:'u1'};render();return id});await W(250);
r=await ev(()=>(document.querySelector('[data-act=qqdel]')||{}).textContent);
ok(r==='Excluir questão e caderno','última questão: o botão diz "Excluir questão e caderno"');
await ev(()=>document.querySelector('[data-act=qqdel]').click());await W(250);
r=await ev(u=>({ask:!!document.querySelector('.qeqask'),t:(document.querySelector('.qeqask')||{}).textContent||'',still:!!qcM(u)}),U);
ok(r.ask&&/caderno também será excluído/.test(r.t)&&r.still,'pede confirmação antes '+JSON.stringify(r.t));
await ev(()=>document.querySelector('[data-act=qqno]').click());await W(200);
ok(await ev(()=>!document.querySelector('.qeqask')&&!!document.querySelector('[data-act=qqdel]')),'Cancelar volta ao botão');
await ev(()=>document.querySelector('[data-act=qqdel]').click());await W(200);await ev(()=>document.querySelector('[data-act=qqok]').click());await W(300);
r=await ev(u=>({gone:!qcM(u),qz:!!ui.qz,toast:(document.querySelector('#undo')||{}).textContent||''}),U);
ok(r.gone&&!r.qz&&/Questão e caderno excluídos/.test(r.toast),'confirmar: questão e caderno excluídos, a bateria fecha '+JSON.stringify(r));
await ev(()=>doUndo());await W(250);
ok(await ev(u=>!!qcM(u)&&qLoad(u).qs.length===1,U),'Desfazer volta o caderno com a questão');
/* 5 Excluir questões pelo Editar caderno */
await ev(c=>{ui.qz=null;ui.qeq=null;tab='qz';ui.qcad=c;const m=qcM(c);ui.qed={id:c,nome:m.nome,ses:m.ses||''};render()},D.cid);await W(300);
ok(await ev(()=>!!document.querySelector('#modal [data-act=qdxgo]')),'Editar caderno tem "Ver questões"');
await ev(()=>{document.querySelector('#modal [name=qen]').value='Titularidade (editado)';document.querySelector('[data-act=qdxgo]').click()});await W(300);
r=await ev(()=>({t:(document.querySelector('#modal .chead h2')||{}).textContent,n:document.querySelectorAll('#modal [data-qdx]').length,dis:!document.querySelector('[data-act=qdxok]')&&!document.querySelector('.qdxic button'),back:!!document.querySelector('#modal .cback[data-act=qdxback]')}));
ok(r.t==='Ver questões'&&r.n===6&&r.dis&&r.back,'lista de marcar com todas as questões; sem marca, sem os ícones; ← volta '+JSON.stringify(r));
await ev(()=>{const L=[...document.querySelectorAll('[data-qdx]')];[0,1].forEach(i=>{L[i].checked=true;L[i].dispatchEvent(new Event('change',{bubbles:true}))})});await W(150);
ok(await ev(()=>document.querySelector('[data-act=qdxok]').getAttribute('aria-label')==='Excluir as 2 marcadas'&&document.querySelector('[data-act=qdxcp]').getAttribute('aria-label')==='Copiar as 2 marcadas'),'os ícones dizem "Copiar as 2 marcadas" e "Excluir as 2 marcadas"');
await ev(()=>{[...document.querySelectorAll('[data-qdx]')].forEach(e=>{if(!e.checked){e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}})});await W(150);
r=await ev(()=>({b:document.querySelector('[data-act=qdxok]').getAttribute('aria-label'),red:document.querySelector('[data-act=qdxok]').classList.contains('bad'),w:/caderno também será excluído/.test(document.querySelector('.qdxft').textContent)}));
ok(r.b==='Excluir as 6 marcadas e o caderno'&&r.red&&r.w,'com todas marcadas: lixeira vermelha "Excluir as 6 marcadas e o caderno", com o aviso '+JSON.stringify(r));
await ev(()=>{[...document.querySelectorAll('[data-qdx]')].forEach((e,i)=>{if(i>1){e.checked=false;e.dispatchEvent(new Event('change',{bubbles:true}))}})});await W(150);
await ev(()=>document.querySelector('[data-act=qdxok]').click());await W(350);
r=await ev(c=>({n:qLoad(c).qs.length,qed:!!document.querySelector('#modal [data-f=qed]'),nome:(document.querySelector('#modal [name=qen]')||{}).value,t:(document.querySelector('#modal [data-f=qed]')||{}).textContent||'',toast:(document.querySelector('#undo')||{}).textContent||''}),D.cid);
ok(r.n===4&&r.qed&&/4 questões/.test(r.t)&&/2 questões excluídas \(saíram também do simulado\)/.test(r.toast),'exclui as 2 e volta ao Editar caderno com 4 questões '+JSON.stringify({n:r.n,qed:r.qed,toast:r.toast}));
ok(r.nome==='Titularidade (editado)','o nome digitado no Editar caderno não se perde');
/* Esc e Cancelar voltam */
await ev(()=>document.querySelector('[data-act=qdxgo]').click());await W(250);await p.keyboard.press('Escape');await W(250);
ok(await ev(()=>!!document.querySelector('#modal [data-f=qed]')&&!ui.qdx),'Esc na lista volta ao Editar caderno');
/* no simulado, a lista tem Tirar daqui no lugar de Excluir */
await ev(s=>{ui.qed={id:s,nome:'',ses:''};render()},E.sim);await W(250);
await ev(()=>document.querySelector('#modal [data-act=qdxgo]').click());await W(250);await ev(()=>document.querySelector('#modal [data-qdx]').click());await W(150);
ok(await ev(()=>!!document.querySelector('#modal [data-act=qdxout]')&&!document.querySelector('#modal [data-act=qdxok]')),'simulado: com uma marcada, ícone de tirar, sem Excluir');
await ev(()=>{ui.qdx=null;ui.qed=null;render()});
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
