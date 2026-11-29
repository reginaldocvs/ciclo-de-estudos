/* Fotos do Excluir questão, para aprovar as telas:
   1 Editar questão (caderno de origem) com Excluir questão no pé; 2 a última questão (confirmação); 3 caderno de erros (Tirar / Excluir de vez);
   4 simulado; 5 Editar caderno com Excluir questões; 6 a lista de marcar; 7 todas marcadas; 8 o aviso depois de excluir.
   Uso: node lint/fotos-qdel.mjs [larguras=1280,390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'1280,390').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qa;delete S0.qnow;delete S0.qerr;S0.qfim={rv:false,cad:false,err:false,sim:false};
const CE=(n,t,s)=>[...Array(n)].map((_,i)=>({numero:i+1,disciplina:'Direito Constitucional',topico:t,tipo:'CE',enunciado:s[i%s.length],gabarito:i%2?'E':'C',origem:'criada',comentario:{por_que_certa:'Fundamentação da questão.'}}));
const TX=['Os estrangeiros de passagem pelo território nacional também são titulares de direitos fundamentais, segundo o STF.','A pessoa jurídica pode impetrar habeas corpus, mas não pode ser paciente dele.','O estrangeiro com filho brasileiro não pode ser extraditado, segundo a jurisprudência do STF.','A pessoa jurídica de direito público é titular de dano moral por ofensa à honra.','O estrangeiro em situação irregular não perde o direito ao livramento condicional.'];
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const shot=async(sel,n)=>{await W(350);const el=await p.$(sel);if(!el){console.log('FALHA sem '+sel+' ('+n+')');bad++;return}await el.screenshot({path:`saida/qdel-${n}-${w}.png`});console.log('foto '+n+' '+w)};
 const D=await ev(j=>{const s=current();S.sel.subj=s.id;S.sel.groups=[{id:'g1',nt:'Titularidade',rows:[{id:'r1',kind:'aula',name:'Aula 02',link:''}]}];addSession(30);const k=S.sessions[S.sessions.length-1].ses,P=qPrev({txt:j}),id=uid();
  qcL().push({id,subj:s.of||s.id,ses:k,nome:'Titularidade dos direitos fundamentais',n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});
  const one=uid(),P1=qPrev({txt:JSON.stringify([JSON.parse(j)[0]])});qcL().push({id:one,subj:QAV,nome:'Caderno de uma questão',n:1,ce:1,me:0,d:today()});qSave(one,{qs:P1.qs});
  tab='qz';ui.qcad=id;save();render();return {cid:id,one}},JSON.stringify(CE(5,'Titularidade dos direitos fundamentais',TX)));
 const openQ=async(cad,i)=>{await ev(([c,i])=>{ui.qed=null;ui.qdx=null;const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i,res:{},fix:false});qAns('C');ui.qz.fix=true;ui.qeq={cad:c,id:ui.qz.ids[ui.qz.i]};render()},[cad,i]);await W(300);
  await ev(()=>{const d=document.querySelector('.qeqdlg');if(d)d.scrollTop=d.scrollHeight})};
 /* 1 origem */
 await openQ(D.cid,2);await shot('.qeqdlg','1-origem');
 /* 2 última questão: confirmação */
 await openQ(D.one,0);await ev(()=>document.querySelector('[data-act=qqdel]').click());await W(250);await ev(()=>{const d=document.querySelector('.qeqdlg');d.scrollTop=d.scrollHeight});await shot('.qeqdlg','2-ultima');
 /* 3 caderno de erros */
 const E=await ev(c=>{ui.qeq=null;ui.qz=null;const o=qLoad(c);qErrTog(c,o.qs[2]);qErrTog(c,o.qs[3]);qErrSync();return qErrM().id},D.cid);
 await openQ(E,0);await shot('.qeqdlg','3-erros');
 /* 4 simulado */
 const SM=await ev(c=>{ui.qeq=null;ui.qz=null;const o=qLoad(c),id=uid(),qs=o.qs.slice(0,3).map(q=>({...JSON.parse(JSON.stringify(q)),id:uid(),src:[c,q.id],sd:'Direito Constitucional'}));qcL().push({id,subj:QAV,sim:1,nome:'Simulado de 29/11',n:0,ce:0,me:0,d:today()});qSave(id,{qs});save();return id},D.cid);
 await openQ(SM,1);await shot('.qeqdlg','4-simulado');
 /* 5 Editar caderno */
 await ev(c=>{ui.qeq=null;ui.qz=null;tab='qz';ui.qcad=c;const m=qcM(c);ui.qed={id:c,nome:m.nome,ses:m.ses||''};render()},D.cid);await W(300);
 await ev(()=>{const d=document.querySelector('#modal .dlg');d.scrollTop=d.scrollHeight});await shot('#modal .dlg','5-editar');
 /* 6 lista de marcar */
 await ev(()=>document.querySelector('[data-act=qdxgo]').click());await W(300);
 await ev(()=>{const L=[...document.querySelectorAll('[data-qdx]')];[2,3].forEach(i=>{L[i].checked=true;L[i].dispatchEvent(new Event('change',{bubbles:true}))})});await shot('#modal .dlg','6-lista');
 /* 7 todas marcadas */
 await ev(()=>{[...document.querySelectorAll('[data-qdx]')].forEach(e=>{if(!e.checked){e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}})});await ev(()=>{const d=document.querySelector('#modal .dlg');d.scrollTop=d.scrollHeight});await shot('#modal .dlg','7-todas');
 /* 8 excluir pela lista: duas (uma está no caderno de erros e no simulado) e o aviso */
 await ev(()=>{[...document.querySelectorAll('[data-qdx]')].forEach((e,i)=>{if(e.checked&&i!==2&&i!==3){e.checked=false;e.dispatchEvent(new Event('change',{bubbles:true}))}})});await W(150);
 await ev(()=>document.querySelector('[data-act=qdxok]').click());await W(400);
 const r=await ev(([c,e,s])=>({n:qLoad(c).qs.length,err:qLoad(e).qs.length,sim:qLoad(s).qs.length,toast:(document.querySelector('#undo')||{}).textContent,qed:!!document.querySelector('#modal [data-f=qed]')}),[D.cid,E,SM]);
 console.log(JSON.stringify(r));await p.screenshot({path:`saida/qdel-8-aviso-${w}.png`});
 if(errs.length){console.log('FALHA erros: '+errs.join(' | '));bad++}
 await b.close();
}
process.exit(bad?1:0);
