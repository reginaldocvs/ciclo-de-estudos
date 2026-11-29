/* Fotos de uma janela de ajuda (ⓘ) inteira, em várias larguras, para aprovar o molde.
   Uso: node lint/fotos-ajuda.mjs [chave=qzinfo] [larguras=390,320,1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const k=process.argv[2]||'qzinfo',ws=(process.argv[3]||'390,320,1280').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;
if(process.env.TODAS){S0.rvgOff=false;S0.trv={...(S0.trv||{}),off:false};S0.rq={...(S0.rq||{}),on:true};S0.srv={...(S0.srv||{}),on:false}} /* TODAS=1: grupos, tópico e questões ligados */
let bad=0;
for(const w of ws){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:4000});const x=mk(p);
 await x.ev(k=>{tab=k==='qzinfo'?'qz':tab;ui.info=k;render()},k);await W(700);
 const r=await x.ev(()=>{const d=document.querySelector('.infodlg');const t=d.querySelector('.infotx');const bad=[...t.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().left<d.getBoundingClientRect().left-1).length;return {h:d.getBoundingClientRect().height,sh:d.scrollHeight,ch:d.clientHeight,bad,sep:t.querySelectorAll('.sepd').length}});
 const el=await p.$('.infodlg');await el.screenshot({path:`saida/ajuda-${k}-${w}.png`});
 console.log((r.bad||r.sep||errs.length?'FALHA ':'OK    ')+`${w}px: altura ${Math.round(r.h)}, rolagem ${r.sh>r.ch+2?'sim':'não'}, cortados ${r.bad}, pontos quebrados ${r.sep} ${errs.join(' | ')}`);if(r.bad||r.sep||errs.length)bad++;
 await b.close();
}
process.exit(bad?1:0);
