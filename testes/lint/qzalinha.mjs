/* Dois consertos da aba Questões (01/12):
   - Ctrl+F no bloco do Novo caderno: a marca amarela fica na linha certa mesmo com linhas longas que quebram (texto_base com \n),
     tela com zoom (1,5) e depois de esticar a caixa. Mede com a própria caixa: um clone dela com o texto até a ocorrência diz em que altura ela está.
   - Lista do caderno: todas as questões, sem Mostrar mais (02/12), com grupos e com um assunto só; o pgCut das outras listas troca ":" por "_" na chave (o clique cortava no ":").
   Uso: node lint/qzalinha.mjs [largura=1100] [zoom=1.5] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||1100),z=+(process.argv[3]||1.5);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.qfim={rv:false,cad:false};
const long='Leia:\n\nO amor é um sopro de coragem, um beijo cálido, jamais arrancará o último suspiro de uma vítima indefesa. Não o pronuncie levianamente — “Isso” e ‘aquilo’ … ― fim.\n\nQueridos advogados, queridos defensores, não chamem de amor o que foi o contrário do amor, o oposto do amor, o antagonista do amor.';
const Q=[...Array(60)].map((_,i)=>({numero:i+1,disciplina:'Língua Portuguesa',topico:i<20?'Formação de palavras':'Vocativo '+(i%3),tipo:'ME',nivel:'fácil',texto_base:i%3?null:long,comando:'',enunciado:'Assinale a alternativa '+(i+1)+' que indica a correta função sintática dos termos destacados no trecho “[[Queridos advogados]], [[queridos defensores]]”, extraído do texto.',alternativas:{A:'Sujeito.',B:'Vocativo.'},gabarito:'B',comentario:{por_que_certa:'Os termos chamam e interpelam os interlocutores e estão isolados por vírgulas: são vocativos, ligados à interlocução.',onde_esta_o_erro:null,o_correto_e:null,alternativas_erradas:null}}));
const J=JSON.stringify(Q,null,2);
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:600});await p.setViewport({width:w,height:600,deviceScaleFactor:z});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
/* ===== Ctrl+F: posição da marca */
await ev(j=>{const s=actives()[0];ui.qimp={subj:s.of||s.id,cad:null,ses:'',nome:'T',txt:j,fd:true};render()},J);await W(400);
const conf=(e=ev)=>e(()=>{const ta=document.querySelector('#modal .qzta'),m=document.querySelector('#modal .qzhl mark.on');if(!m)return null;
 const c=ta.cloneNode();c.style.cssText=getComputedStyle(ta).cssText;c.style.position='absolute';c.style.visibility='hidden';c.style.height='0px';c.style.minHeight='0';c.style.width=ta.getBoundingClientRect().width+'px';
 c.value=ta.value.slice(0,ui.qimp.fa+1);document.body.appendChild(c);const lh=parseFloat(getComputedStyle(ta).lineHeight),pt=parseFloat(getComputedStyle(ta).paddingTop),yb=c.scrollHeight-parseFloat(getComputedStyle(ta).paddingBottom);c.remove();
 const yt=m.offsetTop; /* topo da marca dentro da camada (com o mesmo padding) */
 return {linhaCaixa:Math.round((yb-pt)/lh),linhaMarca:Math.round((yt-pt)/lh)+1,alt:[ta.scrollHeight,document.querySelector('#modal .qzhl').scrollHeight],st:[ta.scrollTop,document.querySelector('#modal .qzhl').scrollTop]}});
for(const q of ['"numero": 47','"numero": 59','“[[Queridos','vocativos, ligados']){
 await ev(q=>{const i=document.querySelector('#modal .qzfq');i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}))},q);await W(250);await ev(()=>qFindGo(1,true));await W(250);
 const r=await conf();ok(r&&r.linhaCaixa===r.linhaMarca&&Math.abs(r.alt[0]-r.alt[1])<2&&Math.abs(r.st[0]-r.st[1])<1,`marca na linha certa: ${q} `+JSON.stringify(r));
}
await ev(()=>{const ta=document.querySelector('#modal .qzta');ta.style.height='420px'});await W(400);await ev(()=>qFindGo(1,true));await W(250);
let r=await conf();ok(r&&r.linhaCaixa===r.linhaMarca,'depois de esticar a caixa '+JSON.stringify(r));
await p.setViewport({width:w-170,height:600,deviceScaleFactor:z});await W(500);await ev(()=>{const ta=document.querySelector('#modal .qzta');ta.scrollTop=ta.scrollTop});await W(200);
r=await conf();ok(r&&r.linhaCaixa===r.linhaMarca&&Math.abs(r.alt[0]-r.alt[1])<2,'janela mais estreita: a camada se refaz '+JSON.stringify(r));
await p.setViewport({width:w,height:600,deviceScaleFactor:z});await W(300);
await ev(()=>{ui.qimp=null;render()});await W(300);
/* ===== lista do caderno: tudo, sem Mostrar mais (02/12), com grupos e com um assunto só; a chave com ":" continua certa no pgCut das outras listas */
const cad=await ev(j=>{const s=actives()[0],id=uid(),P=qPrev({txt:j});qcL().push({id,subj:s.of||s.id,nome:'Grupos',n:P.qs.length,ce:P.ce,me:P.me,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;save();render();return id},J);await W(300);
await ev(()=>{const t=[...document.querySelectorAll('[data-act=qgtog]')].find(e=>/Forma/.test(e.textContent));t.click()});await W(300);
ok(await ev(()=>document.querySelectorAll('.qzq').length===20&&!document.querySelector('.qzcad [data-act=pgmore]')),'grupo aberto: as 20 questões, sem Mostrar mais');
const J1=JSON.stringify(Q.map(q=>({...q,topico:'Assunto único'})));
await ev(j=>{const s=actives()[0],id=uid(),P=qPrev({txt:j});qcL().push({id,subj:s.of||s.id,nome:'Um assunto',n:P.qs.length,ce:P.ce,me:P.me,d:today()});qSave(id,{qs:P.qs});ui.qcad=id;save();render()},J1);await W(300);
ok(await ev(()=>document.querySelectorAll('.qzq').length===60&&!document.querySelector('.qzcad [data-act=pgmore]')),'um assunto só: as 60 questões, sem Mostrar mais');
ok(await ev(()=>{const r=pgCut('rq-a:b',[...Array(9)].map((_,i)=>String(i)));return r.shown.length===6&&/data-id="rq-a_b"/.test(r.more)}),'pgCut: chave com ":" vira "_" (outras listas)');
ok(!errs.length,'sem erros no console '+errs.join(' | '));
/* ===== bloco grande (25/12), com a escala real da tela: um arredondamento por linha, somado em milhares de linhas, punha a marca 1 ou 2 linhas fora */
if(z!==1){const g=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:700,esc:z}),ev=(f,...a)=>g.p.evaluate(f,...a);
ok(await ev(()=>devicePixelRatio)===z,'escala real da tela: '+z);
const JG=JSON.stringify([...Array(420)].map((_,i)=>({...Q[i%60],numero:i+1})),null,1);
await ev(j=>{const s=actives()[0];ui.qimp={subj:s.of||s.id,cad:null,ses:'',nome:'T',txt:j,fd:true};render()},JG);await W(600);
for(const q of ['"numero": 209','"numero": 418']){
 await ev(q=>{const i=document.querySelector('#modal .qzfq');i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}))},q);await W(300);await ev(()=>qFindGo(0,true));await W(300);
 const r=await conf(ev);ok(r&&r.linhaCaixa===r.linhaMarca&&Math.abs(r.alt[0]-r.alt[1])<2&&Math.abs(r.st[0]-r.st[1])<1,`bloco grande (${Math.round(JG.length/1000)} mil caracteres): ${q} `+JSON.stringify(r));
}
ok(!g.errs.length,'bloco grande: sem erros no console '+g.errs.join(' | '));await g.b.close()}
await b.close();process.exit(bad?1:0);
