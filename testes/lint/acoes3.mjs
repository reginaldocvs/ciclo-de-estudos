/* Check final, ações sem teste (3): calendário, grupos, anotações e a barra do ciclo.
   - Calendário da revisão: tocar num dia marcado na lista (rcgo) escolhe o grupo; "Ver na lista" (rcvl); limpar (rcg);
     dia com tópicos: limpar (rctdx); ciclos ligados: tocar no dia escolhe o ciclo, "Ver na lista" (rccyl) e limpar (rccyx).
   - Ver um grupo (rgview) e fechar tocando fora (rgvx).
   - Anotação de uma aula: no Histórico, o clipe abre as anotações (hnote); na revisão, o ícone abre a anotação (nview).
   Uso: node lint/acoes3.mjs [largura=1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||1280);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const D=fs.readFileSync('dados/rico.json','utf8');
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':D,'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const vis=(a,id)=>`[...document.querySelectorAll('[data-act="${a}"]${id!=null?`[data-id="${id}"]`:''}')].filter(e=>e.getClientRects().length)`;
const tap=async(a,id)=>{const r=await ev(([a,id])=>{const e=[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].filter(e=>e.getClientRects().length).pop();if(e)e.click();return e?(e.dataset.id||true):false},[a,id]);await W(260);return r};
const has=(a,id)=>ev(([a,id])=>[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].some(e=>e.getClientRects().length),[a,id]);
const tabTo=async t=>{await ev(t=>{const e=[...document.querySelectorAll(`[data-tab=${t}]`)].find(e=>e.getClientRects().length);if(e)e.click();else{tab=t;render()}},t);await W(350)};
/* (pickarc e ritmore não aparecem mais na tela: a barra do ciclo só é montada na edição, sem toque, e nenhuma lista usa o limite de aulas) */
/* calendário: grupos */
await tabTo('rev');await tap('rvcalm');await W(200);
const g=await tap('rcgo');ok(!!g&&await ev(g=>ui.rcg===g,g),'calendário: tocar no próximo dia marcado escolhe o grupo '+g);
ok(await has('rcvl',g)&&await has('rcg',g),'grupo escolhido: "Ver na lista" e limpar');
await tap('rcg',g);ok(await ev(()=>!ui.rcg),'limpar tira a escolha');
await tap('rcgo',g);await tap('rcvl',g);ok(await ev(()=>!ui.rvcalm&&ui.rvt==='grupos'),'"Ver na lista" fecha o calendário e mostra os grupos '+JSON.stringify(await ev(()=>[ui.rvcalm,ui.rvt,ui.rcg])));
/* dia com tópicos */
await tap('rvcalm');await W(200);
if(await has('rctdx')){await tap('rctdx');ok(await ev(()=>!ui.rctd),'dia com tópicos: limpar')}else ok(false,'dia com tópicos não aparece');
await ev(()=>{ui.rvcalm=null;render()});await W(200);
/* ver um grupo e fechar tocando fora */
const gv=await tap('rgview');ok(!!gv&&await ev(()=>!!ui.rgview&&!!document.querySelector('.rgpop')),'ver um grupo abre a janela');
await ev(()=>document.querySelector('.ov[data-act=rgvx]').click());await W(250);ok(await ev(()=>!ui.rgview&&!document.querySelector('.rgpop')),'tocar fora fecha');
/* anotação numa aula estudada */
const nt=await ev(()=>{let n=0;for(const s of S.sessions){const t=s.topic&&topicById(s.topic);if(!t)continue;for(const i of (s.items||[])){const it=itKey(i);if(!it)continue;let k=t.links.find(x=>sameIt(x,it));if(!k){k={...it};t.links.push(k)}k.note='Anotação do check final';n++}}save();render();return n});
ok(nt>0,'aulas estudadas com anotação ('+nt+')');
await tabTo('reg');await ev(()=>{ui.hq='';render()});await W(200);
for(let i=0;i<12&&!await has('hnote');i++){await ev(()=>{const m=[...document.querySelectorAll('[data-act=hmore]')].filter(e=>e.getClientRects().length).pop();m&&m.click()});await W(250)}
const hk=await tap('hnote');ok(!!hk&&await ev(k=>ui.hnv&&ui.hnv.has(k)&&/Anotação do check final/.test(document.getElementById('app').innerText),hk),'Histórico: o clipe abre a anotação');
await tap('hnote',hk);ok(await ev(k=>!ui.hnv.has(k),hk),'tocar de novo fecha');
await tabTo('rev');await ev(()=>{ui.rvt='grupos';render()});await W(250);
let nv=null;for(const v of ['grupos','topicos','hoje']){await ev(v=>{ui.rvt=v;render()},v);await W(250);if(await has('nview')){nv=v;break}}
if(!nv){await tabTo('ciclo');if(await has('nview'))nv='Ciclo'}
if(!nv){await tabTo('rev');for(const g of await ev(()=>[...document.querySelectorAll('[data-act=rgview]')].map(e=>e.dataset.id))){await tap('rgview',g);if(await has('nview')){nv='grupo '+g;break}await ev(()=>{ui.rgview=null;render()})}}
if(nv){const k=await tap('nview');ok(await ev(k=>ui.nv&&ui.nv.has(k)&&/Anotação do check final/.test(document.getElementById('app').innerText),k),'revisão ('+nv+'): o ícone abre a anotação');await tap('nview',k);ok(await ev(k=>!ui.nv.has(k),k),'tocar de novo fecha')}
else ok(false,'revisão: o ícone da anotação não aparece');
/* calendário: ciclos */
await tabTo('rev');await ev(()=>{ui.rvt=null;render()});await tap('rvadj');await W(200);
await ev(()=>{const e=document.querySelector('[data-act=rvsys][data-id=c]');e&&e.click()});await W(250);await ev(()=>{ui.rvadj=null;render()});
ok(await ev(()=>cyOn()),'revisão por ciclos ligada');
await tap('rvcalm');await W(250);
/* o calendário abre no mês de hoje; os ciclos do rico.json são de outubro e novembro: vai ao mês do último dia de ciclo (o teste não depende da data) */
await ev(()=>{const D=Object.keys(cyDays()).sort();if(D.length){ui.rcm=D[D.length-1].slice(0,7);render()}});await W(250);
const cd=await ev(()=>{const D=cyDays();const k=Object.keys(D).find(d=>document.querySelector(`[data-act=rcday][data-id="${d}"]`));if(!k)return null;document.querySelector(`[data-act=rcday][data-id="${k}"]`).click();return k});await W(260);
ok(cd&&await ev(()=>!!ui.rccy),'calendário: tocar num dia de ciclo escolhe o ciclo '+cd);
ok(await has('rccyx'),'ciclo escolhido: limpar');await tap('rccyx');ok(await ev(()=>!ui.rccy),'limpar tira a escolha');
if(cd){await ev(k=>document.querySelector(`[data-act=rcday][data-id="${k}"]`).click(),cd);await W(260)}
await tap('rccyl');ok(await ev(()=>!ui.rvcalm&&ui.rvt==='ciclos'),'"Ver na lista" mostra a visão Ciclos');
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
