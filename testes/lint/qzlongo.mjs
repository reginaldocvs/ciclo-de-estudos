/* Enunciado longo com o texto dentro (o PDF não separou texto base e pergunta): na tela, o texto vai para o quadro do texto base e a pergunta
   fica embaixo, em letra maior. Só na tela: o texto guardado não muda. Divide na primeira frase que abre a pergunta ("Assinale", "Em “"…)
   com 500+ letras antes e até 600 depois; enunciado curto, caso concreto sem ponto de divisão e questão com texto base ficam como estão.
   Uso: node lint/qzlongo.mjs [largura=390]   FOTOS=1 grava saida/longo-* */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390),FOTOS=!!process.env.FOTOS;let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.qfim={rv:false,cad:false};
const TXT='Leia: '+[...Array(9)].map((_,i)=>`O estudo constante transforma a rotina de quem se prepara, e cada parágrafo ${i+1} deste texto de apoio repete a ideia com outras palavras, para que o trecho fique longo como os das provas.`).join(' ')+' (Texto de apoio, 2026. Adaptado)';
const CMD='Assinale a alternativa que indica a correta função sintática do termo destacado no trecho “O [[estudo]] constante transforma a rotina”, extraído do texto.';
const CASO='Pedro, servidor público, '+'recebeu uma notificação e procurou orientação jurídica sobre o caso, '.repeat(14)+'e foi corretamente informado que';
const Q=[{numero:1,tipo:'ME',enunciado:TXT+' '+CMD,alternativas:{A:'Sujeito.',B:'Objeto direto.',C:'Vocativo.'},gabarito:'A'},
 {numero:2,tipo:'CE',enunciado:CASO+' a notificação vale.',gabarito:'C'},
 {numero:3,tipo:'CE',texto_base:'Um texto base curto.',enunciado:TXT+' '+CMD,gabarito:'C'}];
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const cad=await ev(j=>{const s=actives()[0],id=uid(),P=qPrev({txt:j});qcL().push({id,subj:s.of||s.id,nome:'Longos',n:P.qs.length,ce:P.ce,me:P.me,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;save();render();return id},JSON.stringify(Q));await W(300);
const tela=async i=>{await ev(([c,i])=>{ui.qz=null;const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i,res:{},fix:false})},[cad,i]);await W(350);return ev(()=>{const d=document.querySelector('.qzd'),t=d.querySelector('.qztb');return {tb:t?t.textContent:null,en:d.querySelector('.qzen').textContent,hl:[...d.querySelectorAll('.qzen .qzdq')].map(e=>e.textContent).join()}})};
let T=await tela(0);
ok(T.tb===TXT,'o texto vai para o quadro do texto base, inteiro');
ok(T.en===CMD.replace(/\[\[|\]\]/g,'')&&T.hl==='estudo','a pergunta fica embaixo, com o destaque');
ok(await ev(c=>qLoad(c).qs[0].en.length>1500&&!qLoad(c).qs[0].tb,cad),'o texto guardado não muda');
if(FOTOS){await W(200);await p.screenshot({path:`saida/longo-${w}.png`});await ev(()=>{const d=document.querySelector('.qzd');d.scrollTop=d.scrollHeight});await W(300);await p.screenshot({path:`saida/longo-fim-${w}.png`})}
T=await tela(1);ok(T.tb===null&&T.en.startsWith('Pedro'),'caso concreto sem ponto de divisão: fica no enunciado');
T=await tela(2);ok(T.tb==='Um texto base curto.'&&T.en.startsWith('Leia:'),'com texto base: não divide');
ok(!errs.length,'sem erros no console '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
