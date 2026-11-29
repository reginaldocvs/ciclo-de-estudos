/* Origem das questões (formato 1.2.3): "origem" extraida/criada.
   - ao importar, fica guardada em cada questão; sem o campo, a que tem comentário do professor conta como extraída;
   - Copiar JSON leva "origem" logo depois do gabarito;
   - quando o app escolhe só algumas (número da janelinha, Quantas por sessão, Quantas entram), dentro de erradas / não feitas / outras vêm primeiro as extraídas;
   - o Editar caderno mostra "N extraídas, N criadas" quando o caderno mistura.
   Uso: node lint/qzorig.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qa;delete S0.qnow;S0.qfim={rv:false,cad:false};
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const Q=(i,org,ca)=>({numero:i,disciplina:'P',topico:'Crase',tipo:'CE',enunciado:'Item '+i+'.',gabarito:'C',...(org?{origem:org}:{}),comentario:{por_que_certa:'ok',...(ca?{comentario_do_arquivo:'Do professor.'}:{})}});
/* 4 criadas, 4 extraídas, 2 sem origem (1 com comentário do professor) */
const J=JSON.stringify([Q(1,'criada'),Q(2,'criada'),Q(3,'extraida'),Q(4,'criada'),Q(5,'extraida'),Q(6,'criada'),Q(7,'extraida'),Q(8,'extraida'),Q(9,null,true),Q(10,null,false)]);
const D=await ev(j=>{const P=qParse(j),id=uid();qcL().push({id,subj:QAV,nome:'Misturado',n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});save();return {id,or:P.qs.map(q=>q.or||'-').join(''),qo:P.qs.map(qOr).join('')}},J);
ok(D.or==='ccxcxcxx--'&&D.qo==='ccxcxcxxxc','origem guardada; sem o campo, a com comentário do professor conta como extraída '+JSON.stringify(D));
/* Copiar JSON */
r=await ev(c=>{const L=qExport(c);return {k:Object.keys(L[0]).join(),o:L.map(q=>q.origem[0]).join('')}},D.id);var r;
ok(/gabarito,origem,comentario,id_app$/.test(r.k)&&r.o==='ccececeeec','Copiar JSON: "origem" logo depois do gabarito, em todas '+JSON.stringify(r));
/* prioridade: escolher 4 (todas nunca feitas) → as 4 primeiras devem ser extraídas */
r=await ev(c=>{const o=qLoad(c),ids=o.qs.map(q=>q.id),P=qnPick(c,ids,4),by=new Map(o.qs.map(q=>[q.id,q]));return P.map(id=>qOr(by.get(id))).join('')},D.id);
ok(r==='xxxx','com menos (4 de 10, nenhuma feita): só extraídas '+r);
/* errada criada vem antes de não feita extraída */
r=await ev(c=>{const o=qLoad(c),q1=o.qs[0];S.qa={[c]:{[q1.id]:[{d:today(),r:'E',ok:false}]}};const P=qnPick(c,o.qs.map(q=>q.id),3),by=new Map(o.qs.map(q=>[q.id,q]));return {has:P.includes(q1.id),o:P.map(id=>qOr(by.get(id))).join('')}},D.id);
ok(r.has&&r.o.split('').filter(c=>c==='x').length===2,'a errada (criada) continua entrando antes; o resto, extraídas '+JSON.stringify(r));
/* Quantas entram (qBal): 5 de 10 → primeiro as 5 extraídas */
r=await ev(c=>{const o=qLoad(c),ch=qBal(o.qs,5,c+'t');return o.qs.filter(q=>ch.has(q.id)).map(qOr).join('')},D.id);
ok(r==='xxxxx','Quantas entram = 5: as extraídas primeiro '+r);
/* Editar caderno: a conta */
await ev(c=>{S.qa={};tab='qz';ui.qcad=c;ui.qed={id:c,nome:'Misturado',ses:''};render()},D.id);await W(300);
r=await ev(()=>((document.querySelector('#modal [data-f=qed] .qzedq')||{}).parentElement||{}).textContent||'');
ok(/10 questões\s*·?\s*5 extraídas, 5 criadas/.test(r),'Editar caderno: "10 questões · 5 extraídas, 5 criadas" (sem o tipo, que está no topo) '+JSON.stringify(r.slice(0,120)));
await ev(()=>{const e=document.querySelector('#modal [data-act=qcopy]');e&&e.scrollIntoView({block:'center'})});await W(150);await p.screenshot({path:`saida/qzorig-editar-${w}.png`});
/* caderno de um tipo só: sem a conta */
const id2=await ev(j=>{const P=qParse(j),id=uid();qcL().push({id,subj:QAV,nome:'Só criadas',n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});ui.qed={id,nome:'Só criadas',ses:''};ui.qcad=id;render();return id},JSON.stringify([Q(1,'criada'),Q(2,'criada')]));await W(250);
ok(await ev(()=>!/extraíd/.test((document.querySelector('#modal [data-f=qed]')||{}).textContent||'')),'caderno de um tipo só: sem a conta');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
