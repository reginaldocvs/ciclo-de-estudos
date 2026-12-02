/* "Quantas entram nas revisões" com um número:
   - o sorteio equilibra entre os capítulos e, dentro de cada capítulo, entre os assuntos ("capítulo - assunto"), em rodízio; em cada assunto, primeiro as extraídas;
   - embaixo do número, uma linha diz quantos assuntos ("assunto - subassunto") e subassuntos as que entram cobrem (palavras da tela desde 02/12); com capítulo de fora, aviso com os nomes e "pelo menos N";
     com todos os capítulos e parte dos assuntos, "pelo menos N" para todos os assuntos; com tudo coberto, só a contagem.
   Uso: node lint/qzcobre.mjs [largura=390]   FOTOS=1 grava saida/cobre-* */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390),FOTOS=!!process.env.FOTOS;let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.paused={};delete S0.qc;delete S0.qa;delete S0.qnow;S0.qfim={rv:false,cad:false};
/* 4 capítulos: Formação (12 sufixal, 5 prefixal, 3 parassintética), Pronome (6: 3 pessoal, 3 relativo), Verbo (4, sem assunto), Crase (2) */
const T=[...Array(12)].map(()=>'Formação de palavras - Derivação sufixal'),Q=[...T,...Array(5).fill('Formação de palavras - Derivação prefixal'),...Array(3).fill('Formação de palavras - Parassintética'),
 ...Array(3).fill('Pronome - Pessoal'),...Array(3).fill('Pronome - Relativo'),...Array(4).fill('Verbo'),...Array(2).fill('Crase')];
const J=JSON.stringify(Q.map((tp,i)=>({numero:i+1,disciplina:'Português',topico:tp,tipo:'CE',enunciado:'Item '+(i+1)+' de '+tp+'.',gabarito:'C'})));
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const cid=await ev(j=>{const s=qSubs()[0];S.rq={on:true,iv:[1,4,8],b:{},hold:[]};S.sessions.push({id:'ts1',ses:'ts1',subj:s.id,topic:null,min:40,cycle:S.cycle,set:S.set||1,review:false,kind:'aula',date:addD(today(),-7),items:[]});
 const P=qPrev({txt:j}),id=uid();qcL().push({id,subj:s.id,ses:'ts1',nome:'Português',n:P.qs.length,ce:P.qs.length,me:0,d:today()});qSave(id,{qs:P.qs});save();tab='qz';ui.qcad=id;ui.qdv=id;render();return id},J);await W(300);
await ev(c=>document.querySelector(`[data-act=qdvk][data-id="${c}:q:num"]`).click(),cid);await W(250);
const set=async n=>{await ev(([c,n])=>{const e=document.querySelector(`[data-dvt="${c}:q"]`);e.value=String(n);e.dispatchEvent(new Event('change',{bubbles:true}))},[cid,n]);await W(300);
 return ev(c=>{const o=qLoad(c),IN=new Set(qPartsOf(c,'q').flat()),C={};o.qs.filter(q=>IN.has(q.id)).forEach(q=>C[q.tp]=(C[q.tp]||0)+1);const e=document.querySelector('.qzdvc');return {C,t:e?e.textContent:'',w:e?e.classList.contains('qzpcw'):null}},cid)};
const shot=async n=>{if(FOTOS){await ev(()=>{const e=document.querySelector('.qzdvt');e.scrollIntoView({block:'start'});scrollBy(0,-90)});await W(200);await p.screenshot({path:`saida/cobre-${n}-${w}.png`})}};
let r=await set(3);
ok(r.w===true&&r.t==='Cobre 3 dos 4 assuntos. Fica de fora: Crase. Para cobrir todos, escolha pelo menos 4.','3 entram: aviso com o capítulo de fora — '+r.t);await shot('3');
r=await set(8);
const F=k=>r.C['Formação de palavras - '+k]||0;
ok(['Derivação sufixal','Derivação prefixal','Parassintética'].map(F).sort().join()==='0,1,1'&&(r.C['Pronome - Pessoal']||0)===1&&(r.C['Pronome - Relativo']||0)===1,'8 entram: Formação e Pronome alternam os assuntos '+JSON.stringify(r.C));
ok(r.w===false&&r.t==='Cobre os 4 assuntos e 6 dos 7 subassuntos. Para todos os subassuntos, pelo menos 9.','8 entram: todos os capítulos, parte dos assuntos — '+r.t);await shot('8');
r=await set(10);ok(r.t==='Cobre os 4 assuntos e os 7 subassuntos.'&&F('Parassintética')===1,'10 entram: tudo coberto — '+r.t);await shot('10');
/* ===== Quantas resolver agora (Resolver tudo do caderno) */
await ev(()=>{ui.qdv=null;render()});await W(250);
await ev(c=>document.querySelector(`[data-act=qnop][data-qk="${c}|cad"]`).click(),cid);await W(300);
const qn=async v=>{await ev(v=>{const e=document.querySelector('.qnwin');e.value=String(v);e.dispatchEvent(new Event('change',{bubbles:true}))},v);await W(300);return ev(()=>{const e=document.querySelector('.qncov');return e?{t:e.textContent,w:e.classList.contains('qzpcw')}:null})};
ok(await ev(()=>!document.querySelector('.qncov')),'Quantas resolver agora com todas: sem linha');
r=await qn(3);ok(r&&r.w&&/^Cobre 3 dos 4 assuntos do caderno\. Fica de fora: (Formação de palavras|Pronome|Verbo|Crase)\.$/.test(r.t),'Quantas agora, 3: aviso do capítulo de fora — '+(r&&r.t));
if(FOTOS){await W(150);await p.screenshot({path:`saida/cobre-agora-${w}.png`})}
r=await qn(8);ok(r&&!r.w&&r.t==='Cobre os 4 assuntos do caderno e 6 dos 7 subassuntos.','Quantas agora, 8: alterna os assuntos — '+(r&&r.t));
const pk=await ev(c=>{const o=qLoad(c),by=new Map(o.qs.map(q=>[q.id,q]));return new Set(qnPick(c,o.qs.map(q=>q.id),8).map(id=>by.get(id).tp)).size},cid);ok(pk===6,'o Resolver pega as mesmas: 6 assuntos ('+pk+')');
await ev(()=>{ui.qn=null;render()});await W(200);
/* ===== Simulado */
await ev(()=>{const b=document.querySelector('[data-act=qsim]');b?b.click():(ui.qsim={n:{},pol:'rand',ord:'grp',nome:'',sd:'t'},render())});await W(300);
const sim=async v=>{await ev(v=>{const e=document.querySelector('[name=qsn]');e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},v);await W(250);return ev(()=>[...document.querySelectorAll('.qsimcv')].map(e=>({t:e.textContent,w:e.classList.contains('qzpcw')})))};
let S1=await sim(3);ok(S1.length===1&&S1[0].w&&/^.+: Cobre 3 dos 4 assuntos\. Fica de fora: .+\. Para cobrir todos, pelo menos 4\.$/.test(S1[0].t),'Simulado com 3: aviso por disciplina — '+JSON.stringify(S1));
if(FOTOS){await ev(()=>document.querySelector('#qsimcv').scrollIntoView({block:'center'}));await W(150);await p.screenshot({path:`saida/cobre-simulado-${w}.png`})}
S1=await sim(4);ok(S1.length===1&&!S1[0].w&&/: Cobre os 4 assuntos e 4 dos 7 subassuntos\.$/.test(S1[0].t),'Simulado com 4: todos os capítulos — '+JSON.stringify(S1));
const nm=await ev(()=>qcL().length);await ev(()=>{const f=document.querySelector('form[data-f=qsim]');f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))});await W(400);
const sm=await ev(n=>{const m=qcL().slice(n).find(x=>x.sim);if(!m)return null;const o=qLoad(m.id);return new Set(o.qs.map(q=>qTpSp(q.tp)[0])).size},nm);
ok(sm===4,'o simulado montado cobre os 4 capítulos, como o aviso disse ('+sm+')');
ok(!errs.length,'sem erros no console '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
