/* Fotos do "Excluir lá também" (a mesma questão em outros cadernos): 1 Editar questão; 2 a caixa marcada; 3 lista Excluir questões; 4 o aviso.
   Uso: node lint/fotos-qtw.mjs [larguras=390,1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const ws=(process.argv[2]||'390,1280').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qa;delete S0.qnow;delete S0.qerr;S0.qfim={cad:false};
const TX=['Os estrangeiros de passagem pelo território nacional também são titulares de direitos fundamentais.','A pessoa jurídica pode impetrar habeas corpus, mas não pode ser paciente dele.','O estrangeiro com filho brasileiro não pode ser extraditado.','A pessoa jurídica de direito público é titular de dano moral.'];
const J=JSON.stringify(TX.map((t,i)=>({numero:i+1,disciplina:'Direito Constitucional',topico:'Titularidade',tipo:'CE',enunciado:t,gabarito:'C',origem:'criada'})));
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const shot=async(sel,n)=>{await W(350);const el=await p.$(sel);if(!el){console.log('FALHA sem '+sel);bad++;return}await el.screenshot({path:`saida/qtw-${n}-${w}.png`});console.log('foto '+n+' '+w)};
 const D=await ev(j=>{const s=current(),mk2=(nome,subj,txt)=>{const P=qPrev({txt}),id=uid();qcL().push({id,subj,nome,n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});return id};
  const a=mk2('Titularidade',s.id,j),r=mk2('Revisão geral',QAV,j);
  const cp=JSON.stringify(qExport(a));const c=mk2('Constitucional - cópia',QAV,cp);const oc=qLoad(c);oc.qs[2].en='Texto editado nesta cópia.';qSave(c,oc);
  tab='qz';ui.qcad=a;save();render();return {a,r,c}},J);
 await ev(a=>{const o=qLoad(a);qzOpen({cad:a,ids:o.qs.map(q=>q.id),i:2,res:{},fix:false});qAns('C');ui.qeq={cad:a,id:ui.qz.ids[2]};render()},D.a);await W(300);
 await ev(()=>{const d=document.querySelector('.qeqdlg');d.scrollTop=d.scrollHeight});await shot('.qeqdlg','1-editar');
 await ev(()=>{const c=document.querySelector('[data-qtw]');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))});await shot('.qeqdlg','2-marcada');
 await ev(()=>document.querySelector('[data-act=qqdel]').click());await W(350);
 const r1=await ev(d=>({a:qLoad(d.a).qs.length,r:qLoad(d.r).qs.length,c:qLoad(d.c).qs.length,t:(document.querySelector('#undo')||{}).textContent}),D);console.log(JSON.stringify(r1));
 await p.screenshot({path:`saida/qtw-4-aviso-${w}.png`});
 await ev(a=>{ui.qz=null;ui.qeq=null;const m=qcM(a);ui.qed={id:a,nome:m.nome,ses:''};render()},D.a);await W(250);await ev(()=>document.querySelector('[data-act=qdxgo]').click());await W(300);
 await ev(()=>{const L=[...document.querySelectorAll('[data-qdx]')];[0,1].forEach(i=>{L[i].checked=true;L[i].dispatchEvent(new Event('change',{bubbles:true}))})});await ev(()=>{const d=document.querySelector('#modal .dlg');d.scrollTop=d.scrollHeight});await shot('#modal .dlg','3-lista');
 if(errs.length){console.log('FALHA '+errs.join(' | '));bad++}
 await b.close();
}
process.exit(bad?1:0);
