/* Embaralhar questões (Editar caderno, padrão ligado):
   - ligado: cada Resolver tocado traz uma ordem nova; desligado: a ordem do caderno;
   - tocar numa questão da lista abre nela, sem embaralhar; o simulado não tem o interruptor e mantém a sua ordem;
   - o interruptor aparece no Editar caderno (com 2+ questões) e liga/desliga.
   Uso: node lint/qzsh.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];delete S0.qc;delete S0.qa;delete S0.qzp;S0.qfim={cad:false,sim:false};
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const id=await ev(()=>{const s=current(),j=JSON.stringify([...Array(12)].map((_,i)=>({numero:i+1,tipo:'CE',topico:'T',enunciado:'Questão '+(i+1)+'.',gabarito:'C'}))),P=qPrev({txt:j}),id=uid();qcL().push({id,subj:s.id,nome:'Caderno',n:12,ce:12,me:0,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;save();render();return id});
await W(300);
const ordem=c=>ev(c=>ui.qz?ui.qz.ids.map(i=>qLoad(c).qs.findIndex(q=>q.id===i)+1).join(','):'',c);
const reset=()=>ev(()=>{ui.qz=null;ui.qed=null;render()});
/* interruptor */
await ev(c=>{const m=qcM(c);ui.qed={id:c,nome:m.nome,ses:''};render()},id);await W(250);
let r=await ev(()=>{const e=document.querySelector('#modal [data-act=qqsh]');return e?{on:e.getAttribute('aria-checked'),t:e.closest('.rvrow').textContent}:null});
ok(r&&r.on==='true'&&/Embaralhar questões/.test(r.t),'Editar caderno: "Embaralhar questões", ligado por padrão '+JSON.stringify(r));
/* ligado: três Resolver tocados, ordens novas */
const L=[];for(let k=0;k<3;k++){await reset();await W(100);await ev(()=>document.querySelector('[data-act=qall]').click());await W(200);L.push(await ordem(id))}
const base='1,2,3,4,5,6,7,8,9,10,11,12';
ok(L.every(o=>o.split(',').length===12)&&new Set(L).size>1&&L.some(o=>o!==base),'ligado: cada Resolver traz as 12, numa ordem nova '+JSON.stringify(L));
/* tocar numa questão da lista: abre nela, na ordem do caderno */
await reset();await W(150);
r=await ev(()=>{const b=[...document.querySelectorAll('[data-act=qgo]')];const k=b.find(e=>e.dataset.id==='0');if(!k)return null;k.click();return {i:ui.qz&&ui.qz.i}});await W(150);
ok(r&&r.i===0&&(await ordem(id))===base,'tocar na 1ª questão da lista abre nela, sem embaralhar');
/* desligado */
await reset();await ev(c=>{const m=qcM(c);ui.qed={id:c,nome:m.nome,ses:''};render()},id);await W(200);await ev(()=>document.querySelector('#modal [data-act=qqsh]').click());await W(200);
r=await ev(c=>({qsh:qcM(c).qsh,on:document.querySelector('#modal [data-act=qqsh]').getAttribute('aria-checked')}),id);
ok(r.qsh===false&&r.on==='false','o interruptor desliga '+JSON.stringify(r));
await reset();await W(100);await ev(()=>document.querySelector('[data-act=qall]').click());await W(200);
ok((await ordem(id))===base,'desligado: a ordem do caderno');
/* abrir pelo código (não por toque) não embaralha: as conferências antigas seguem valendo */
await ev(c=>{delete qcM(c).qsh;ui.qz=null;const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i:0,res:{},fix:false})},id);await W(150);
ok((await ordem(id))===base,'aberta sem toque, a bateria fica na ordem recebida');
/* simulado: sem o interruptor */
const sim=await ev(c=>{ui.qz=null;const o=qLoad(c),id=uid(),qs=o.qs.slice(0,4).map(q=>({...JSON.parse(JSON.stringify(q)),id:uid(),src:[c,q.id],sd:'X'}));qcL().push({id,subj:QAV,sim:1,nome:'Simulado',n:0,ce:0,me:0,d:today()});qSave(id,{qs});ui.qed={id,nome:'Simulado',ses:''};render();return id},id);await W(250);
ok(await ev(()=>!document.querySelector('#modal [data-act=qqsh]')),'simulado: sem "Embaralhar questões"');
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
