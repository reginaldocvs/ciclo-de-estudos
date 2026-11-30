/* Check final, ações sem teste (1): editar o ciclo e adicionar disciplina.
   - Editar ciclo: duplicar (dup), excluir a cópia (del, dois toques) e Desfazer; tirar do ciclo (off) e voltar (on);
     remover a original (hide, dois toques: sai do ciclo e fica escondida) e Desfazer; mover para baixo (mvs).
   - Adicionar disciplina (addopen): a escondida aparece para escolher (nmpick); "Criar uma nova" (nmnew) limpa a escolha;
     "Adicionar todas" (addall) traz as escondidas para "Fora do ciclo"; fechar tocando fora (addclose).
   Uso: node lint/acoes1.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const tap=async(a,id,n=1)=>{for(let i=0;i<n;i++){await ev(([a,id])=>{const e=[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].filter(e=>e.getClientRects().length).pop();if(e)e.click();return !!e},[a,id]);await W(220)}};
const has=(a,id)=>ev(([a,id])=>[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].some(e=>e.getClientRects().length),[a,id]);
const undo=async()=>{await tap('undo');await W(200)};
const subj=id=>ev(id=>{const s=S.subjects.find(x=>x.id===id);return s?{off:!!s.off,hid:!!s.hid,of:s.of||null,i:S.subjects.indexOf(s)}:null},id);
const A=await ev(()=>actives().filter(s=>!s.of&&s.ed).slice(0,3).map(s=>s.id));
ok(A.length===3,'o plano de exemplo tem 3 disciplinas originais no ciclo');
await ev(()=>{tab='ciclo';render()});await W(200);await tap('edopen');await W(200);
ok(await has('off',A[1]),'Editar ciclo abre, com "Tirar do ciclo" em cada disciplina');
/* duplicar e excluir a cópia */
const n0=await ev(()=>S.subjects.length);await tap('dup',A[0]);
const cp=await ev(o=>{const c=S.subjects.filter(s=>s.of===o).pop();return c?c.id:null},A[0]);
ok(cp&&(await ev(()=>S.subjects.length))===n0+1,'duplicar no ciclo: uma cópia ligada à original');
await tap('del',cp);ok(!(await subj(cp)),'excluir a cópia: um toque exclui (com Desfazer)');
await undo();ok(!!(await subj(cp)),'Desfazer traz a cópia de volta');
await tap('del',cp);
/* tirar do ciclo e voltar */
await tap('off',A[1]);let s=await subj(A[1]);ok(s&&s.off&&!s.hid,'tirar do ciclo: vai para "Fora do ciclo", sem esconder');
await tap('on',A[1]);s=await subj(A[1]);ok(s&&!s.off,'colocar no ciclo de novo');
/* remover a original (esconde) */
await tap('hide',A[2]);s=await subj(A[2]);ok(s&&s.hid&&s.off,'remover a original: um toque tira do ciclo e esconde (os registros ficam; com Desfazer)');
await undo();s=await subj(A[2]);ok(s&&!s.hid&&!s.off,'Desfazer volta a disciplina ao ciclo');
await tap('hide',A[2]);
/* mover para baixo */
const ord0=await ev(()=>actives().map(s=>s.id).join(','));const mv=await ev(id=>{const e=[...document.querySelectorAll(`[data-act=mvs][data-id="${id}"]`)].find(e=>+e.dataset.dir>0&&!e.disabled);if(!e)return false;e.click();return true},A[0]);await W(250);
const ord1=await ev(()=>actives().map(s=>s.id).join(','));
ok(mv&&ord0!==ord1&&ord1.split(',').indexOf(A[0])===ord0.split(',').indexOf(A[0])+1,'mover para baixo: a disciplina desce uma posição');
/* adicionar disciplina: escolher a escondida, criar nova, adicionar todas */
await tap('addopen');await W(200);
await ev(()=>{const e=document.querySelector('[data-act=dd][data-id=nm]');if(e)e.click()});await W(200);
const dbg=await ev(id=>({hid:(S.subjects.find(s=>s.id===id)||{}).hid,addm:!!ui.addm,dd:ui.dd,af:S.sel.af,ed:(S.subjects.find(s=>s.id===id)||{}).ed,gone:S.subjects.filter(gone).map(s=>s.id),picks:[...document.querySelectorAll('[data-act=nmpick]')].map(e=>e.dataset.id)}),A[2]);
ok(await has('nmpick',A[2]),'Adicionar disciplina: a escondida aparece para escolher '+JSON.stringify(dbg));
await tap('nmpick',A[2]);let sel=await ev(()=>({nn:S.sel.nn,id:S.sel.nnid}));ok(sel.id===A[2],'escolher a escondida preenche o nome '+JSON.stringify(sel));
await ev(()=>{const e=document.querySelector('[data-act=dd][data-id=nm]');if(e)e.click()});await W(200);
await tap('nmnew');sel=await ev(()=>({nn:S.sel.nn,id:S.sel.nnid,nw:S.sel.nnnew}));ok(!sel.id&&!sel.nn&&sel.nw,'"Criar uma nova disciplina" limpa a escolha');
ok(await has('addall'),'"Adicionar todas" aparece com disciplina escondida');
await tap('addall');s=await subj(A[2]);ok(s&&!s.hid&&s.off,'"Adicionar todas": a escondida volta, em "Fora do ciclo"');
await tap('addopen');await W(200);await ev(()=>{const o=document.querySelector('.ov[data-act=addclose]');if(o)o.click()});await W(200);
ok(await ev(()=>!ui.addm&&!document.querySelector('.addm')),'tocar fora fecha "Adicionar disciplina"');
await tap('edclose');await W(200);
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
