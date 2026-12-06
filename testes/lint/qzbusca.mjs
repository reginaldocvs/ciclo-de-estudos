/* Três ajustes da aba Questões (01/12):
   - Excluir questões: "Marcar todas" (marca, desmarca; com algumas marcadas, marca as que faltam), contagem "n de N marcadas" e Shift+clique (marca ou desmarca um trecho).
   - Novo caderno: Ctrl+F abre "Procurar no bloco" (contagem "k de N", Enter/Shift+Enter, Esc fecha só a busca, marca amarela no lugar certo); sem link na tela.
   - Comentário do professor: uma linha por análise de alternativa e no fecho ("Letra a."), sem mudar o texto guardado; "a)" no meio da frase não quebra.
   Uso: node lint/qzbusca.mjs [largura=1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||1280);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.qfim={rv:false,cad:false};
const CA='a) Certa. Reflete a regra (art. 5º, XVIII). b) Errada. Exige aviso prévio. c) Errada. Só decisão judicial, como no inciso a) do artigo. d) Errada. Não há exceção. Letra a.';
const Q=[...Array(14)].map((_,i)=>({numero:i+1,disciplina:'X',topico:'Assunto '+(i%3+1),tipo:i===0?'ME':'CE',enunciado:i===0?'Questão com comentário do professor.':'Item número '+(i+1)+' sobre associação'+(i%4?'':' paramilitar')+'.',alternativas:i===0?{A:'Um',B:'Dois',C:'Três',D:'Quatro'}:null,gabarito:i===0?'A':(i%2?'C':'E'),origem:i===0?'extraida':'criada',comentario:{por_que_certa:null,onde_esta_o_erro:null,o_correto_e:null,alternativas_erradas:null,comentario_do_arquivo:i===0?CA:null}}));
const J=JSON.stringify(Q,null,1);
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const cad=await ev(j=>{const s=actives()[0],id=uid(),P=qPrev({txt:j});qcL().push({id,subj:s.of||s.id,nome:'Caderno busca',n:P.qs.length,ce:P.ce,me:P.me,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;save();render();return id},J);await W(300);
/* ===== Excluir questões: Marcar todas e Shift+clique */
await ev(c=>{const m=qcM(c);ui.qed={id:c,nome:m.nome,ses:''};render()},cad);await W(250);await x.act('qdxgo',cad);await W(300);
const N=14,cnt=()=>ev(()=>document.querySelector('#modal .qdxc').textContent),sel=()=>ev(()=>ui.qdx.sel.length),marks=()=>ev(()=>[...document.querySelectorAll('#modal [data-qdx]')].map(c=>c.checked?1:0).join(''));
ok(await ev(()=>!!document.querySelector('#modal [data-qdxall]'))&&await cnt()===`0 de ${N} marcadas`,'Excluir questões: "Marcar todas" com "0 de 14 marcadas"');
await ev(()=>document.querySelector('#modal [data-qdxall]').click());await W(200);
ok(await sel()===N&&await cnt()===`${N} de ${N} marcadas`&&!/0/.test(await marks()),'Marcar todas marca as 14');
ok(/Excluir as 14 marcadas e o caderno/.test(await ev(()=>document.querySelector('#modal [data-act=qdxok]').getAttribute('aria-label'))),'com todas marcadas, o ícone avisa que o caderno sai junto');
await ev(()=>document.querySelector('#modal [data-qdxall]').click());await W(200);ok(await sel()===0&&await cnt()===`0 de ${N} marcadas`,'tocar de novo desmarca todas');
await ev(()=>document.querySelectorAll('#modal [data-qdx]')[1].click());await W(150);
ok(await ev(()=>{const a=document.querySelector('#modal [data-qdxall]');return !a.checked&&a.indeterminate}),'com só algumas marcadas, a caixa fica com traço');
await ev(()=>document.querySelector('#modal [data-qdxall]').click());await W(150);ok(await sel()===N,'com algumas marcadas, o toque marca as que faltam');
await ev(()=>document.querySelector('#modal [data-qdxall]').click());await W(150);
const box=async i=>(await p.$$('#modal [data-qdx]'))[i];
await (await box(2)).click();await p.keyboard.down('Shift');await (await box(9)).click();await p.keyboard.up('Shift');await W(200);
ok(await sel()===8&&(await marks()).startsWith('0011111111')&&await cnt()===`8 de ${N} marcadas`,'Shift+clique marca da 3 à 10 '+await marks());
await (await box(5)).click();await p.keyboard.down('Shift');await (await box(7)).click();await p.keyboard.up('Shift');await W(200);
ok(await sel()===5&&(await marks()).startsWith('0011100011'),'Shift+clique desmarca da 6 à 8 '+await marks());
ok((await ev(()=>document.querySelector('#modal [data-act=qdxok]').getAttribute('aria-label')))==='Excluir as 5 marcadas','o ícone acompanha: "Excluir as 5 marcadas"');
await ev(()=>{ui.qdx=null;ui.qed=null;ui.qedBack=null;render()});await W(200);
/* ===== Procurar no bloco (Ctrl+F) */
await ev(j=>{const s=actives()[0];ui.qimp={subj:s.of||s.id,cad:null,ses:'',nome:'Teste',txt:j};render()},J);await W(350);
ok(await ev(()=>!document.querySelector('[data-act=qfopen]')&&!document.querySelector('#modal .qzfind')),'sem link nem barra de busca até o Ctrl+F');
await ev(()=>document.querySelector('#modal input').focus());await p.keyboard.down('Control');await p.keyboard.press('f');await p.keyboard.up('Control');await W(250);
ok(await ev(()=>!!ui.qimp.fd&&document.activeElement.classList.contains('qzfq')),'Ctrl+F na janela abre "Procurar no bloco" com o cursor no campo');
await p.type('#modal .qzfq','paramilitar');await W(250);
const fc=()=>ev(()=>document.querySelector('#modal .qzfc').textContent);
const n0=(J.match(/paramilitar/g)||[]).length;ok(await fc()===`1 de ${n0}`,'conta as ocorrências: '+await fc());
const al=await ev(()=>{const ta=document.querySelector('#modal .qzta'),m=document.querySelector('#modal .qzhl mark.on'),t=ta.value.slice(ta.selectionStart,ta.selectionEnd);const r=m.getBoundingClientRect(),rt=ta.getBoundingClientRect();return {t,txt:m.textContent,inline:getComputedStyle(m).display==='inline',vis:r.top>=rt.top&&r.bottom<=rt.bottom,w:r.width<rt.width/2,h:Math.abs(document.querySelector('#modal .qzhl').scrollHeight-ta.scrollHeight)<2}});
ok(al.t==='paramilitar'&&al.txt==='paramilitar'&&al.inline&&al.vis&&al.w&&al.h,'marca amarela só no texto achado, visível na caixa e alinhada '+JSON.stringify(al));
await p.keyboard.press('Enter');await W(150);ok(await fc()===`2 de ${n0}`&&await ev(()=>!!ui.qimp),'Enter vai à próxima, sem enviar o formulário');
await p.keyboard.down('Shift');await p.keyboard.press('Enter');await p.keyboard.up('Shift');await W(150);ok(await fc()===`1 de ${n0}`,'Shift+Enter volta');
await ev(()=>{const i=document.querySelector('#modal .qzfq');i.value='xyzw';i.dispatchEvent(new Event('input',{bubbles:true}))});await W(150);ok(await fc()==='Não encontrado','texto que não existe: "Não encontrado"');
await p.keyboard.press('Escape');await W(200);ok(await ev(()=>!!ui.qimp&&!ui.qimp.fd&&!document.querySelector('#modal .qzfind')),'Esc fecha só a busca, a janela continua');
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
await ev(()=>{ui.qimp=null;render()});await W(200);
/* ===== Comentário do professor com quebras */
const qid=await ev(c=>qLoad(c).qs[0].id,cad);await ev(([c,id])=>{qStart(c,[id],0);render()},[cad,qid]);await W(350);await ev(()=>qAns('A'));await W(250);await ev(()=>{ui.qz.prof=true;render()});await W(250);
const L=await ev(()=>document.querySelector('.qzpft').textContent.split('\n'));
ok(L.length===5&&/^b\) Errada/.test(L[1])&&/^d\) Errada/.test(L[3])&&L[4]==='Letra a.','comentário do professor: uma linha por alternativa e o fecho sozinho '+JSON.stringify(L.map(l=>l.slice(0,12))));
ok(L[2].includes('inciso a) do artigo'),'"a)" no meio da frase não quebra');
ok(await ev(c=>qLoad(c).qs[0].c.ca,cad)===CA,'o texto guardado não muda');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
