/* Ações que nenhum teste tocava (cobertura da jornada): a busca no bloco do importador
   (Ctrl+F, qfnext, qfprev, qfx) e a grade "Ir para outra questão" (qzgrid), que só aparece com mais de 80 questões.
   Uso: node lint/qzfindgrid.mjs [largura=1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||1280);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.qfim={rv:false,cad:false};delete S0.qc;delete S0.qa;delete S0.qerr;
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const ce=n=>({numero:n,disciplina:'Português',topico:'Crase',tipo:'CE',nivel:'médio',texto_base:null,comando:'Julgue o item.',enunciado:`Afirmação número ${n} sobre a crase.`,alternativas:null,gabarito:n%2?'C':'E',origem:'criada',comentario:{por_que_certa:null,onde_esta_o_erro:null,o_correto_e:null,alternativas_erradas:null,comentario_do_arquivo:null}});
const J=a=>JSON.stringify(a,null,1);
/* busca no bloco */
await ev(t=>{const s=actives()[0];ui.qimp={subj:s.of||s.id,cad:null,ses:'',nome:'Busca',txt:t};tab='qz';render()},J([1,2,3].map(ce)));await W(300);
await p.click('#modal .qzta');await p.keyboard.down('Control');await p.keyboard.press('f');await p.keyboard.up('Control');await W(250);
ok(await ev(()=>!!document.querySelector('#modal .qzfq')&&document.activeElement===document.querySelector('#modal .qzfq')),'Ctrl+F no bloco abre a busca com o cursor no campo');
await p.type('#modal .qzfq','número');await W(200);
await p.click('#modal [data-act=qfnext]');await W(200);
const c1=await ev(()=>document.querySelector('#modal .qzfc').textContent);
await p.click('#modal [data-act=qfnext]');await W(200);
const c2=await ev(()=>document.querySelector('#modal .qzfc').textContent);
await p.click('#modal [data-act=qfprev]');await W(200);
const c3=await ev(()=>document.querySelector('#modal .qzfc').textContent);
const nx=c=>(+c.split(' ')[0])%3+1;ok(/ de 3$/.test(c1)&&+c2.split(' ')[0]===nx(c1)&&c3===c1,`Próxima e Anterior andam entre as 3 ocorrências (${c1} → ${c2} → ${c3})`);
for(let k=0;k<3&&await ev(()=>document.querySelector('#modal .qzfc').textContent)!=='1 de 3';k++){await p.click('#modal [data-act=qfprev]');await W(150)}
await p.click('#modal [data-act=qfprev]');await W(200);
const c4=await ev(()=>document.querySelector('#modal .qzfc').textContent);await p.click('#modal [data-act=qfnext]');await W(200);
ok(c4==='3 de 3'&&await ev(()=>document.querySelector('#modal .qzfc').textContent)==='1 de 3','Anterior na primeira vai para a última, e Próxima na última volta para a primeira');
await ev(()=>{const i=document.querySelector('#modal .qzfq');i.value='inexistente';i.dispatchEvent(new Event('input',{bubbles:true}))});await W(200);await p.click('#modal [data-act=qfnext]');await W(200);
ok(await ev(()=>document.querySelector('#modal .qzfc').textContent)==='Não encontrado','termo que não existe: "Não encontrado"');
await p.click('#modal [data-act=qfx]');await W(250);
ok(await ev(()=>!document.querySelector('#modal .qzfind')&&document.activeElement===document.querySelector('#modal .qzta')),'fechar a busca tira a barra e volta o cursor para o bloco');
ok(await ev(()=>ui.qimp.txt.includes('Afirmação número 3')),'o bloco continua igual');
await ev(()=>{ui.qimp=null;render()});
/* grade com mais de 80 questões */
const cad=await ev(t=>{const s=actives()[0],id=uid(),P=qPrev({txt:t});qcL().push({id,subj:s.of||s.id,nome:'Grande',n:P.qs.length,ce:P.ce,me:0,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;save();render();return id},J(Array.from({length:90},(_,i)=>ce(i+1))));await W(300);
await ev(c=>{const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i:44,res:{},fix:false})},cad);await W(350);
ok(await ev(()=>!!document.querySelector('[data-act=qzgrid]')&&!document.querySelector('.qzgrid')),'com 90 questões, a barra única aparece e a grade começa fechada');
await p.click('[data-act=qzgrid]');await W(300);
const G=await ev(()=>{const g=document.querySelector('.qzgrid'),c=g&&g.querySelector('.cur');if(!g||!c)return null;const gr=g.getBoundingClientRect(),cr=c.getBoundingClientRect();return {n:g.querySelectorAll('.qzgc').length,t:c.textContent,vis:cr.top>=gr.top&&cr.bottom<=gr.bottom,exp:document.querySelector('[data-act=qzgrid]').getAttribute('aria-expanded')}});
ok(G&&G.n===90&&G.t==='45'&&G.vis&&G.exp==='true','abrir a grade: 90 botões, a questão 45 marcada e visível: '+JSON.stringify(G));
await ev(()=>document.querySelector('.qzgrid .qzgc[data-id="79"]').click());await W(300);
ok(await ev(()=>/Questão 80/.test(document.querySelector('.qzd').innerText)),'tocar no 80 vai para a questão 80');
await p.click('[data-act=qzgrid]');await W(200);await p.click('[data-act=qzgrid]');await W(200);
ok(await ev(()=>!document.querySelector('.qzgrid')),'tocar de novo fecha a grade');
ok(!errs.length,'sem erros no console'+(errs.length?': '+errs.join(' | '):''));
await b.close();console.log(bad?`${bad} falhas`:'busca no bloco e grade: tudo certo');process.exit(bad?1:0);
