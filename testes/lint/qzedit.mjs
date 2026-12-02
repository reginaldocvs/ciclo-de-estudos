/* Editar caderno (seção Questões) e Editar questão:
   - a tela do caderno não tem mais Acrescentar; o Editar caderno tem "Questões" com Acrescentar e Ver questões (caderno de erros e simulado: só Ver questões);
   - Acrescentar abre no lugar do Editar, com ← e Cancelar que voltam; acrescentar volta para o Editar com a contagem nova;
   - Copiar (Ver questões › Marcar todas › Copiar): formato do guia, numerado de 1 ao total, gabarito com a correção da bandeira, sem respostas; o JSON copiado volta a ser lido igual;
   - a bandeira (depois de responder) tem "Editar a questão": muda texto base, comando, enunciado, alternativas (na ordem e com as letras da tela)
     e comentário, grava por cima da mesma questão (a resposta continua) e também na origem, quando é cópia (caderno de erros); enunciado vazio não salva.
   Uso: node lint/qzedit.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qa;delete S0.qnow;delete S0.qerr;S0.qfim={rv:false,cad:false};
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const ME=n=>[...Array(n)].map((_,i)=>({numero:i+1,disciplina:'Português',topico:'Crase',tipo:'ME',texto_base:i===0?'Texto de apoio.':null,comando:'Assinale a correta.',enunciado:'Crase, item '+(i+1)+'.',alternativas:{A:'Primeira',B:'Segunda',C:'Terceira',D:'Quarta'},gabarito:'B',comentario:{por_que_certa:'Porque sim.',onde_esta_o_erro:null,o_correto_e:null,alternativas_erradas:{A:'Não é.'}}}));
const CE=(n,s)=>[...Array(n)].map((_,i)=>({numero:i+1,disciplina:'Português',topico:'Regência',tipo:'CE',enunciado:'Regência '+s+' '+(i+1)+'.',gabarito:'C',comentario:{por_que_certa:'Está certo.'}}));
const D=await ev(j=>{const s=current();S.sel.subj=s.id;S.sel.groups=[{id:'g1',nt:'Crase',rows:[{id:'r1',kind:'aula',name:'Aula de crase',link:''}]}];addSession(30);const k=S.sessions[S.sessions.length-1].ses,P=qPrev({txt:j}),id=uid();
 qcL().push({id,subj:s.of||s.id,ses:k,nome:'Caderno de crase',n:P.qs.length,ce:2,me:3,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;save();render();return {cid:id}},JSON.stringify(ME(3).concat(CE(2,'a'))));
await W(300);
ok(await ev(()=>!document.querySelector('[data-act=qmore]')),'a tela do caderno não tem mais o botão Acrescentar');
await x.act('qed',D.cid);await W(300);
let r=await ev(()=>{const d=document.querySelector('#modal [data-f=qed]');return d?{t:d.textContent.replace(/\s+/g,' '),more:!!d.querySelector('[data-act=qedmore]'),cp:!!d.querySelector('[data-act=qdxgo]')}:null});
ok(r&&/Questões\s*5 questões\s*·?\s*2 CE, 3 ME/.test(r.t)&&r.more&&r.cp,'Editar caderno: "Questões · 5 questões · 2 CE, 3 ME" com Acrescentar e Ver questões '+JSON.stringify(r&&r.t.slice(0,240)));
/* Acrescentar: troca de janela com ← ; Cancelar volta; o nome digitado não se perde */
await ev(()=>{const e=document.querySelector('#modal [name=qen]');e.value='Crase (editado)'});await x.act('qedmore',D.cid);await W(300);
r=await ev(()=>({t:(document.querySelector('#modal .chead h2')||{}).textContent,back:!!document.querySelector('#modal .chead [data-act=qimpback].cback'),qed:!!document.querySelector('#modal [data-f=qed]'),cancel:(document.querySelector('#modal [data-f=qimp] .rvcfa .btn.g')||{getAttribute:()=>null}).getAttribute('data-act')}));
ok(r.t==='Acrescentar questões'&&r.back&&!r.qed&&r.cancel==='qimpback','Acrescentar abre no lugar do Editar, com ← e Cancelar que voltam '+JSON.stringify(r));
await ev(()=>document.querySelector('#modal [data-f=qimp] .rvcfa .btn.g').click());await W(300);
ok(await ev(()=>!!document.querySelector('#modal [data-f=qed]')&&document.querySelector('#modal [name=qen]').value==='Crase (editado)'),'Cancelar volta ao Editar caderno, com o nome que estava digitado');
await x.act('qedmore',D.cid);await W(250);await ev(j=>{const t=document.querySelector('#modal [name=qj]');t.value=j;t.dispatchEvent(new Event('input',{bubbles:true}))},JSON.stringify(CE(2,'nova')));await W(300);
await x.submit('#modal form[data-f=qimp]');await W(400);
r=await ev(c=>({qed:!!document.querySelector('#modal [data-f=qed]'),n:qLoad(c).qs.length,t:(document.querySelector('#modal [data-f=qed]')||{}).textContent||''}),D.cid);
ok(r.qed&&r.n===7&&/7 questões/.test(r.t),'acrescentar 2: volta ao Editar caderno com 7 questões '+JSON.stringify({qed:r.qed,n:r.n}));
/* Copiar JSON */
await ev(()=>{window.__cp=null;navigator.clipboard.writeText=t=>{window.__cp=t;return Promise.resolve()}});
await ev(c=>{const o=qLoad(c);o.qs[1].gf='C';qSave(c,o)},D.cid);await x.act('qdxgo',D.cid);await W(250);
await ev(()=>{const a=document.querySelector('#modal [data-qdxall]');a.checked=true;a.dispatchEvent(new Event('change',{bubbles:true}))});await W(150);await x.act('qdxcp');await W(300);
r=await ev(()=>{const t=window.__cp;if(!t)return null;const L=JSON.parse(t);return {n:L.length,num:L.map(q=>q.numero).join(),g1:L[1].gabarito,f:Object.keys(L[0]).join(),c:Object.keys(L[0].comentario).join(),toast:(document.querySelector('#undo')||{}).textContent,ans:/"r"|resposta/.test(t)}});
ok(r&&r.n===7&&r.num==='1,2,3,4,5,6,7'&&r.g1==='C'&&!r.ans,'Copiar JSON: 7 questões numeradas de 1 a 7, gabarito com a correção, sem respostas '+JSON.stringify(r));
ok(r&&r.f==='numero,disciplina,topico,tipo,texto_base,comando,enunciado,alternativas,gabarito,origem,comentario,id_app'&&/por_que_certa,onde_esta_o_erro,o_correto_e,alternativas_erradas/.test(r.c),'campos do guia (e o id_app no fim, só do app) '+JSON.stringify(r&&{f:r.f,c:r.c}));
ok(r&&/7 questões copiadas/.test(r.toast||''),'aviso "7 questões copiadas"');
r=await ev(c=>{const P=qParse(window.__cp),o=qLoad(c);return {n:P.qs.length,bad:P.bad.length,same:P.qs.every((q,i)=>q.en===o.qs[i].en&&q.t===o.qs[i].t&&JSON.stringify(q.al)===JSON.stringify(o.qs[i].al))}},D.cid);
ok(r.n===7&&!r.bad&&r.same,'o JSON copiado volta a ser lido igual '+JSON.stringify(r));
/* Editar a questão pela bandeira */
await ev(()=>{ui.qdx=null;ui.qedBack=null;ui.qed=null;render()});await W(150);
await ev(c=>{const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i:0,res:{},fix:false})},D.cid);await W(300);
ok(await ev(()=>!document.querySelector('[data-act=qeqgo]')),'antes de responder, não há Editar a questão');
await ev(()=>qAns('A'));await W(250);await ev(()=>document.querySelector('[data-act=qfix]').click());await W(200);
ok(await ev(()=>!!document.querySelector('.qzfix [data-act=qeqgo]')),'a bandeira tem "Editar a questão"');
const disp=await ev(()=>[...document.querySelectorAll('.qzd [data-act=qans]')].map(e=>e.textContent.replace(/\s+/g,' ').trim()).slice(0,4));
await ev(()=>document.querySelector('[data-act=qeqgo]').click());await W(300);
r=await ev(()=>{const d=document.querySelector('.qeqdlg');return d?{al:[...d.querySelectorAll('.qeqal')].map(l=>l.querySelector('b').textContent+' '+l.querySelector('textarea').value),en:d.querySelector('[name=qen]').value,tb:d.querySelector('[name=qtb]').value,top:+getComputedStyle(d).zIndex>+getComputedStyle(document.querySelector('.qzd')).zIndex,z:[getComputedStyle(d).zIndex,getComputedStyle(document.querySelector('.qzd')).zIndex]}:null});
ok(r&&r.en==='Crase, item 1.'&&r.tb==='Texto de apoio.'&&r.al.length===4&&r.top,'Editar questão abre por cima do Resolver, com o texto da questão '+JSON.stringify(r));
ok(r&&r.al.every((a,i)=>(disp[i]||'').replace(/\s+/g,'').includes(a.replace(/\s+/g,'').slice(1))),'alternativas na ordem e com as letras da tela '+JSON.stringify({tela:disp,janela:r&&r.al}));
await ev(()=>{const d=document.querySelector('.qeqdlg');d.querySelector('[name=qen]').value='';});await x.submit('#modal form[data-f=qeq]');await W(250);
ok(await ev(()=>!!document.querySelector('.qeqdlg')&&/enunciado não pode ficar vazio/.test((document.querySelector('#undo')||{}).textContent||'')),'enunciado vazio não salva');
const tA=await ev(()=>{const d=document.querySelector('.qeqdlg'),L=[...d.querySelectorAll('.qeqal')],t=L[0].querySelector('textarea');t.value='Primeira (corrigida)';d.querySelector('[name=qen]').value='Crase, item 1 (corrigido).';d.querySelector('[name=qcpq]').value='Explicação nova.';return t.name.slice(3)});
await x.submit('#modal form[data-f=qeq]');await W(300);
r=await ev(([c,k])=>{const q=qLoad(c).qs[0];return {en:q.en,al:q.al[k],pq:q.c.pq,dlg:!!document.querySelector('.qeqdlg'),tela:(document.querySelector('.qzen')||{}).textContent,res:!!(ui.qz&&ui.qz.res[q.id]),qa:((S.qa||{})[c]||{})[q.id]?.length||0}},[D.cid,tA]);
ok(r.en==='Crase, item 1 (corrigido).'&&r.al==='Primeira (corrigida)'&&r.pq==='Explicação nova.'&&!r.dlg&&r.tela===r.en&&r.res&&r.qa===1,'salvar: enunciado, a alternativa da letra certa e o comentário mudam; a resposta continua '+JSON.stringify(r));
/* cópia no caderno de erros: a edição vale na origem */
const E=await ev(c=>{const o=qLoad(c),q=o.qs[3];qErrTog(c,q);qErrSync();const m=qErrM(),oe=qLoad(m.id);ui.qz=null;render();return {eid:m.id,qid:oe.qs[0].id,src:oe.qs[0].src}},D.cid);
await ev(e=>{const o=qLoad(e.eid);qzOpen({cad:e.eid,ids:[e.qid],i:0,res:{},fix:false})},E);await W(300);await ev(()=>qAns('C'));await W(200);await ev(()=>document.querySelector('[data-act=qfix]').click());await W(150);await ev(()=>document.querySelector('[data-act=qeqgo]').click());await W(250);
await ev(()=>{document.querySelector('.qeqdlg [name=qen]').value='Regência editada no caderno de erros.'});await x.submit('#modal form[data-f=qeq]');await W(300);
r=await ev(e=>({o:qLoad(e.src[0]).qs.find(q=>q.id===e.src[1]).en,c:qLoad(e.eid).qs[0].en}),E);
ok(r.o==='Regência editada no caderno de erros.'&&r.c===r.o,'no caderno de erros, a edição vale também na questão de origem '+JSON.stringify(r));
await ev(()=>{ui.qz=null;tab='qz';ui.qcad=qErrM().id;ui.qed={id:qErrM().id,nome:'',ses:''};render()});await W(300);
ok(await ev(()=>!document.querySelector('#modal [data-act=qedmore]')&&!!document.querySelector('#modal [data-act=qdxgo]')),'caderno de erros: só Ver questões, sem Acrescentar');
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
