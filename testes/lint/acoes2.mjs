/* Check final, ações sem teste (2): revisões e rodadas.
   - Revisão por tópico, Ajustes: + e − no intervalo (tvstep), remover (tvdel), adicionar (tvadd), Restaurar padrão (tvdef); Salvar grava.
   - Revisão por sessões: abrir os ajustes e fechar tocando fora (srcfgx).
   - Nova rodada: aparece o bloco Rodadas, abrir/recolher (rodtog), Desfazer nova rodada (rundo) volta à rodada 1.
   - Estatísticas com duas rodadas: escolher a rodada (sset) filtra; "Todas as rodadas" volta.
   Uso: node lint/acoes2.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const tap=async(a,id)=>{const r=await ev(([a,id])=>{const e=[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].filter(e=>e.getClientRects().length).pop();if(e)e.click();return !!e},[a,id]);await W(230);return r};
const has=(a,id)=>ev(([a,id])=>[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].some(e=>e.getClientRects().length),[a,id]);
const tabTo=async t=>{await ev(t=>{const e=[...document.querySelectorAll(`[data-tab=${t}]`)].find(e=>e.getClientRects().length);if(e)e.click();else{tab=t;render()}},t);await W(300)};
const iv=()=>ev(()=>ui.trviv?ui.trviv.map(Number):null);
/* revisão por tópico: intervalos */
await tabTo('rev');await tap('rvadj');await W(200);
if(!await tap('trvcfg')){await ev(()=>{ui.trvcfg=true;ui.trviv=trvIv().slice();ui.rvadj=null;render()});await W(200)}
ok(await has('tvstep','0:1'),'Ajustes da revisão por tópico abre com os intervalos');
const a0=await iv();
await tap('tvstep','0:1');let a=await iv();ok(a&&a[0]===a0[0]+1,'+ aumenta a 1ª revisão em 1 dia '+JSON.stringify([a0,a]));
await tap('tvstep','0:-1');await tap('tvstep','0:-1');a=await iv();ok(a&&a[0]===a0[0]-1,'− diminui');
await tap('tvdel','1');a=await iv();ok(a&&a.length===a0.length-1,'remover uma revisão '+JSON.stringify(a));
await tap('tvadd');a=await iv();ok(a&&a.length===a0.length,'Adicionar revisão: uma a mais, com o último intervalo '+JSON.stringify(a));
await tap('tvdef');a=await iv();ok(JSON.stringify(a)==='[7,15,30,30,60]','Restaurar padrão: 7 · 15 · 30 · 30 · 60');
await tap('tvstep','4:1');await ev(()=>document.querySelector('form[data-f=trvcfg]').requestSubmit());await W(300);
ok(await ev(()=>JSON.stringify(trvIv())==='[7,15,30,30,61]'&&!ui.trvcfg),'Salvar grava os intervalos e fecha '+await ev(()=>JSON.stringify(trvIv())));
/* revisão por sessões: fechar tocando fora */
await tap('rvadj');await W(200);
if(!await tap('srcfg')){await ev(()=>{ui.srcfg=true;ui.rvadj=null;render()});await W(200)}
ok(await ev(()=>!!ui.srcfg&&!!document.querySelector('.dlg[aria-label="Revisão por sessões"]')),'Ajustes da revisão por sessões abre');
await tap('srcfgx');ok(await ev(()=>!ui.srcfg&&!document.querySelector('.dlg[aria-label="Revisão por sessões"]')),'tocar fora fecha');
/* rodadas */
const pid=await ev(()=>S.plan);const set0=await ev(()=>S.set||1);
await ev(()=>{ui.rvadj=null;render()});
await tabTo('ciclo');/* um estudo registrado na rodada (sem ele não há "Nova rodada") */
{const sid=await ev(()=>actives()[0].id);await tap('rreg',sid);await W(200);await ev(()=>{const g=S.sel.groups[0];if(!g.rows.length)g.rows.push({id:uid(),kind:'aula',name:'',link:'',q:''});g.nt='Tópico rodada';g.rows[0].name='Aula 1';render()});await x.fill('#modal input[name=m]','0h40');await x.submit('#modal form[data-f=man]');await W(300)}
ok(await ev(()=>S.sessions.length===1),'um estudo registrado');
await ev(()=>{const e=document.querySelector('#mtt .plsel');if(e)e.click()});await W(300);
ok(await tap('plset',pid),'lista de planos: "Nova rodada"');
const r1=await ev(()=>({set:S.set,back:!!S.rodBack,to:S.rodBack&&S.rodBack.to}));
ok(r1.set===set0+1&&r1.back,'Nova rodada: começa a rodada '+(set0+1)+' '+JSON.stringify(r1));
/* o bloco Rodadas */
const plEd=async()=>{await tabTo('ciclo');for(let i=0;i<3&&!await has('rodtog');i++){if(!await has('pled',pid)){await ev(()=>{const e=document.querySelector('#mtt .plsel');if(e)e.click()});await W(300)}await tap('pled',pid);await W(300)}};
await plEd();ok(await has('rodtog'),'Editar plano: o bloco Rodadas aparece');
const op0=await has('rundo');await tap('rodtog');const op1=await has('rundo');
ok(op0!==op1,'tocar em Rodadas abre/recolhe '+JSON.stringify([op0,op1]));
if(!op1)await tap('rodtog');
ok(await has('rundo'),'aberto: "Desfazer nova rodada" enquanto a rodada nova está vazia');
/* estatísticas: duas rodadas (antes de desfazer) */
await tabTo('st');ok(await has('sset','2')&&await has('sset','all'),'Estatísticas: escolher a rodada');
await tap('sset','2');ok(await ev(()=>ui.ss===2&&!!document.querySelector('[data-act=sset][data-id="2"].on')),'Rodada 2 escolhida');
await tap('sset','all');ok(await ev(()=>ui.ss==='all'),'Todas as rodadas de novo');
/* desfazer a nova rodada */
await plEd();if(!await has('rundo'))await tap('rodtog');
const rt=await tap('rundo');const r2=await ev(()=>({set:S.set||1,back:S.rodBack&&S.rodBack.to}));
ok(r2.set===set0&&r1.set===set0+1,'Desfazer nova rodada: volta à rodada '+set0+' '+JSON.stringify({rt,r2,ple:await ev(()=>[ui.ple,ui.pl,tab])}));
ok(await ev(()=>/Nova rodada desfeita/.test((document.getElementById('undo')||document.body).textContent)),'aviso "Nova rodada desfeita"');
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
