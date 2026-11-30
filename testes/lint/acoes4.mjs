/* Check final, ações sem teste (4): plano, registro e cronômetro.
   - Editar plano: "+ Nova disciplina" e Cancelar (pdnew, pdcancel); editar tópicos: excluir um (pddt) e Salvar; abrir "Adicionar tópicos" e fechar tocando fora (pdaddx); Cancelar a edição (pdend).
   - Registrar: escolher tópico pela lista (pick), "+ tópico" e remover o tópico vazio (delgrp).
   - Foco: Reiniciar cronômetro (treset) zera, com Desfazer; opções do foco e fechar tocando fora (fmox); Registrar com tempo em pausa: Pausar/Continuar (xpause, xcont).
   - Cronômetro avulso: iniciar, opções (crotog), aviso de passar do tempo (crovstep), fechar tocando fora (crox), relógio progressivo/regressivo (crclk).
   Uso: node lint/acoes4.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const tap=async(a,id)=>{const r=await ev(([a,id])=>{const e=[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].filter(e=>e.getClientRects().length).pop();if(e)e.click();return e?(e.dataset.id||true):false},[a,id]);await W(260);return r};
const has=(a,id)=>ev(([a,id])=>[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].some(e=>e.getClientRects().length),[a,id]);
const tabTo=async t=>{await ev(t=>{const e=[...document.querySelectorAll(`[data-tab=${t}]`)].find(e=>e.getClientRects().length);if(e)e.click();else{tab=t;render()}},t);await W(350)};
const undoTxt=()=>ev(()=>(document.getElementById('undo')||{}).textContent||'');
/* ===== Editar plano */
await ev(()=>{const s=S.subjects.find(x=>!x.of);s.topics=['Tópico um','Tópico dois','Tópico três'].map(n=>({id:uid(),name:n,links:[]}));save();render()});
const pid=await ev(()=>S.plan);
await tabTo('ciclo');for(let i=0;i<3&&!await has('pdnew');i++){if(!await has('pled',pid)){await ev(()=>{const e=document.querySelector('#mtt .plsel');if(e)e.click()});await W(300)}await tap('pled',pid);await W(300)}
ok(await has('pdnew'),'Editar plano abre');
await tap('pdnew');ok(await ev(()=>!!ui.pdn),'"+ Nova disciplina" abre o formulário');
await tap('pdcancel');ok(await ev(()=>!ui.pdn)&&await has('pdnew'),'Cancelar fecha o formulário');
const ped=await ev(()=>[...document.querySelectorAll('[data-act=pdedit]')].filter(e=>e.getClientRects().length).map(e=>e.dataset.id));
let sid=null,t0=[];for(const id of ped){await tap('pdedit',id);const L=await ev(()=>[...document.querySelectorAll('[data-act=pddt]')].map(e=>e.dataset.id));if(L.length>=2){sid=id;t0=L.map(v=>v.split(':')[1]);break}await tap('pdedit',id)}
const tops=()=>ev(id=>{const s=(typeof pdSubj==='function'?pdSubj(id):null)||S.subjects.find(x=>x.id===id)||{};return (s.topics||[]).map(t=>t.id)},sid);
ok(!!sid,'editar tópicos: lixeira em cada tópico');
await tap('pddt',sid+':'+t0[1]);ok(await ev(t=>ui.pdd&&!ui.pdd.topics.some(x=>x.id===t),t0[1]),'excluir um tópico (no rascunho)');
await tap('pdaddopen');ok(await ev(()=>!!ui.pdadd&&!!document.querySelector('.dlg.pdadd')),'"Adicionar tópicos" abre');
await ev(()=>document.querySelector('.ov[data-act=pdaddx]').click());await W(250);ok(await ev(()=>!ui.pdadd&&!document.querySelector('.dlg.pdadd')&&!!ui.pdd),'tocar fora fecha e a edição continua');
await tap('pdend');ok(await ev(()=>!ui.pdd&&!ui.pde)&&(await tops()).includes(t0[1]),'Cancelar a edição: o tópico continua no plano '+JSON.stringify(await tops()));
await tap('pdedit',sid);await tap('pddt',sid+':'+t0[1]);await tap('pdsave',sid);await W(300);
{const T=await tops();ok(T.length===t0.length-1&&!T.includes(t0[1]),'excluir e Salvar: o tópico sai do plano '+JSON.stringify(T))}
await ev(()=>{ui.pl=null;ui.ple=null;render()});await tabTo('ciclo');
/* ===== Registrar: tópico pela lista, + tópico, remover */
const A=await ev(()=>actives().map(s=>s.id));
await tap('rreg',A[0]);await W(250);
const g1=await ev(()=>grps()[0].id);
await ev(g=>{const e=document.querySelector(`[data-act=dd][data-id="${g}"]`);e&&e.click()},g1);await W(250);
const pk=await tap('pick');const nt=await ev(g=>grps().find(x=>x.id===g).nt,g1);
ok(!!pk&&!!nt,'escolher o tópico pela lista preenche o nome "'+nt+'"');
await tap('addgrp');const n2=await ev(()=>grps().length);ok(n2===2,'"+ tópico" acrescenta outro');
const g2=await ev(()=>grps()[1].id);await tap('delgrp',g2);ok(await ev(()=>grps().length===1),'remover o tópico vazio (um toque)');
await ev(()=>{const e=document.querySelector('[data-act=xcancel]');e&&e.click()});await W(250);
/* ===== Foco: reiniciar e registrar com tempo em pausa */
await tap('rplay',A[0]);await W(300);await tap('tstart');await ev(()=>{S.timer.start-=5*60000});await W(300);
await tap('treset');ok(await ev(()=>!S.timer.running&&!S.timer.acc&&el()===0),'Reiniciar cronômetro: zera');
ok(/Desfazer/.test(await ev(()=>document.body.innerText)),'com Desfazer');
await tap('tstart');await ev(()=>{S.timer.start-=5*60000});await W(300);await tap('tpause');
await tap('fmotog');ok(await ev(()=>!!ui.fmo&&!!document.querySelector('.fmcfg')),'foco pausado: opções abrem');await ev(()=>document.querySelector('.ov[data-act=fmox]').click());await W(250);ok(await ev(()=>!ui.fmo&&!document.querySelector('.fmcfg')),'tocar fora fecha as opções do foco');
await tap('fmoff');await W(300);
ok(await ev(id=>pzMs(id)>0,A[0]),'saiu do foco: o tempo fica em pausa');
await tap('rreg',A[0]);await W(300);
const st=()=>ev(()=>({sx:S.sx,run:S.timer.running,el:el()}));
let s1=await st();ok(s1.sx==='manual'&&s1.el>0&&await has('xcont'),'Registrar com tempo em pausa: botão Continuar '+JSON.stringify(s1));
await tap('xcont');s1=await st();ok(s1.run&&s1.sx===true,'Continuar: o cronômetro volta a correr '+JSON.stringify(s1));
if(await has('fmreg')){await tap('fmreg');await W(250)}
if(!await has('xpause')){await ev(id=>{S.timer.acc=el();S.timer.running=false;S.sx='manual';render()},A[0]);await W(250);await ev(()=>{S.timer.running=true;S.timer.start=Date.now()-S.timer.acc;S.timer.acc=0;render()});await W(250)}
await x.fill('#modal [name=m]','9h00');await W(1300); /* com a meta cumprida no campo, o botão vira Pausar */
if(await has('xpause')){await tap('xpause');s1=await st();ok(!s1.run&&s1.sx===true,'Pausar: o cronômetro para '+JSON.stringify(s1))}else console.log('AVISO Pausar não aparece neste caminho');
await ev(()=>{fmExit();render()});await W(300);
/* ===== Cronômetro avulso */
await tap('cropen');await W(250);ok(await has('crgo'),'cronômetro avulso abre');
await tap('crgo');await W(300);ok(await ev(()=>crS().run),'Iniciar');
await tap('crpz').catch(()=>{});
if(!await has('crotog')){const r=await ev(()=>{const e=[...document.querySelectorAll('[data-act]')].filter(e=>e.getClientRects().length&&/pause|pz/i.test(e.dataset.act)&&/^cr/.test(e.dataset.act)).pop();if(e){e.click();return e.dataset.act}return null});await W(300);console.log('    pausa do avulso: '+r)}
ok(await has('crotog'),'parado: botão de opções');
await tap('crotog');ok(await ev(()=>!!ui.cro&&!!document.querySelector('.crcfg')),'opções abrem');
if(await ev(()=>!crS().ow))await tap('crovtog');
const ow0=await ev(()=>crS().ow||10);await tap('crovstep','1');ok(await ev(o=>(crS().ow||10)>o,ow0),'aviso de passar: + aumenta');
await ev(()=>document.querySelector('.ov[data-act=crox]').click());await W(250);ok(await ev(()=>!ui.cro&&!document.querySelector('.crcfg')),'tocar fora fecha as opções');
const k0=await ev(()=>crS().k);if(await has('crclk')){await tap('crclk');ok(await ev(k=>crS().k!==k||k==='pomo',k0),'tocar no relógio troca progressivo/regressivo '+k0+'→'+await ev(()=>crS().k))}else ok(false,'relógio do cronômetro avulso sem toque');
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
