/* Ajudas no ⓘ (desde 06/12): as explicações saíram de dentro das janelas e das frases cinza das chaves.
   Cada janela tem o ⓘ no cabeçalho (ou no cartão), que abre a ajuda certa; os textos que saíram não aparecem mais;
   os avisos de situação e de consequência ficam. Uso: node lint/janinfo.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/rico.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.rvgOff=false;S0.trv={...(S0.trv||{}),off:false};S0.rq={...(S0.rq||{}),on:true};delete S0.qc;delete S0.qa;delete S0.qerr;
const Q=JSON.stringify(Array.from({length:6},(_,i)=>({numero:i+1,disciplina:'X',topico:['Crase','Regência'][i%2],tipo:i%3?'CE':'ME',enunciado:`Afirmação ${i+1}.`,gabarito:i%3?'C':'A',alternativas:i%3?undefined:{A:'um',B:'dois',C:'três',D:'quatro',E:'cinco'}})));
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const D=await ev(q=>{const P=qPrev({txt:q}),id=uid(),sb=qSubs().find(z=>qSesL(z.id).length)||current(),ses=(qSesL(sb.id)[0]||{}).k;qcL().push({id,subj:sb.id,nome:'Aulas 01-02',n:6,ce:4,me:2,d:today(),ses});qSave(id,{qs:P.qs});qErrSync();tab='qz';save();render();return {id}},Q);
/* janela → [como abrir, ⓘ esperado, título da ajuda, textos que não podem estar] */
const J=[
 ['Editar caderno',"ui.qed={id:D.id,nome:'Aulas 01-02',ses:''}",'qed','Editar caderno',['ordem nova a cada vez','mudam de lugar a cada vez','Ver questões abre a lista','O caderno aparece nas revisões','Sem sessão, o caderno não entra']],
 ['Caderno de erros',"const m=qErrMk();ui.qerg=current().id;ui.qed={id:m.id,nome:'',ses:''}",'qerr','Caderno de erros',['erra várias vezes entram sozinhas','Para guardar ou tirar uma questão']],
 ['Novo caderno (Avulso)',"ui.qimp={subj:QAV}",'qimp','Novo caderno',['Para simulado, prova anterior']],
 ['Banco de questões',"ui.qcad=null;render();document.querySelector('[data-act=qsim]').click()",'qsim','Banco de questões',['Saem de todos os cadernos da disciplina']],
 ['Ver questões',"ui.qcad=D.id;ui.qdx={id:D.id,sel:[]}",'qdx','Ver questões',['Toque numa questão para ver e editar']],
 ['Para refazer',"tab='rev';ui.redo=true",'redo','Para refazer',['Toque numa linha para abrir']],
 ['Revisão por questões (ajustes)',"tab='rev';ui.rqcfg=true",'rq','Revisão por questões',['Cada sessão de uma disciplina é revisada mais tarde','Mudar vale a partir da próxima sessão']],
 ['Revisão por tópico (ajustes)',"tab='rev';ui.trvcfg=true",'trv','Revisão por tópico',['dá para mudar ao iniciar']],
 ['Ajustes de revisão',"tab='rev';ui.rvadj=true",'rvdias','Como funciona a revisão',['Selo “reforçar” nos tópicos']],
 ['Revisão de consolidação',"tab='rev';ui.csd={a:1,b:S.cycle||1,rd:S.set||1,f:'err',acc:false,p:qLim(),sel:{}}",'cons','Revisão de consolidação',['Para revisar o que está mais fraco','Também as que você errou antes']]];
for(const [nm,js,k,t,gone] of J){
 await ev((js,D)=>{ui.qed=ui.qimp=ui.qdx=ui.redo=ui.rqcfg=ui.trvcfg=ui.rvadj=ui.csd=ui.info=ui.qsim=null;tab='qz';ui.qcad=null;render();new Function('D',js)(D);render()},js,D);await W(400);
 const r=await ev(G=>{const d=[...document.querySelectorAll('#modal .dlg')].pop(),bt=d&&d.querySelector('.chead .mhinfo .infob'),tx=d?d.textContent:'';return {bt:bt&&bt.dataset.id,gone:G.filter(g=>tx.includes(g)),sub:d?[...d.querySelectorAll('.rvlb>.mut')].map(e=>e.textContent).filter(t=>/^[A-ZÁÉ]/.test(t)&&!/revisão|sessão|depois|após/i.test(t)):[]}},gone);
 ok(r.bt===k&&!r.gone.length,`${nm}: ⓘ no cabeçalho (${k}) e sem os textos que foram para ele `+JSON.stringify(r));
 await ev(()=>[...document.querySelectorAll('#modal .dlg')].pop().querySelector('.chead .mhinfo .infob').click());await W(300);
 const h=await ev(()=>{const d=document.querySelector('.infodlg');return d?d.querySelector('h2').textContent:''});ok(h===t,`${nm}: o ⓘ abre "${t}" `+h);
}
/* ajuda do Editar revisão (tópico) leva o aviso da data; consolidação explica "Só tópicos com acerto até"; Como funciona explica Reforçar */
r0:{const r=await ev(()=>({trv:INFO.trv().h,cons:INFO.cons().h,rv:INFO.rvdias().h}));ok(/A data de uma revisão registrada não muda/.test(r.trv)&&/Só tópicos com acerto até/.test(r.cons)&&/Reforçar abaixo de/.test(r.rv),'os textos que saíram entraram nas ajudas que já existiam')}
/* seção Revisões do caderno: ⓘ ao lado do título; sem a frase da chave */
await ev(id=>{ui.info=null;tab='qz';ui.qcad=id;render()},D.id);await W(300);
r1:{const r=await ev(()=>({i:(document.querySelector('.qzrv .qzsh .infob')||{dataset:{}}).dataset.id,t:(document.querySelector('.qzrv')||{}).textContent||''}));ok(r.i==='qzrv'&&!/junto com a parte dela/.test(r.t),'Revisões do caderno: ⓘ ao lado do título '+r.i)}
/* Configurações: ⓘ nos cartões Modo foco, Backup e Versões anteriores; sem as explicações e sem a chave Textos de ajuda */
await ev(()=>{tab='bk';ui.qcad=null;render()});await W(300);
r2:{const r=await ev(()=>({ids:[...document.querySelectorAll('#app .card.hasinfo>.infob')].map(e=>e.dataset.id),t:document.getElementById('app').textContent}));
 ok(['tema','foco','dados','dados'].every((k,i)=>r.ids[i]===k)&&!/Salve um arquivo com todos|Quando seus dados são trocados|5 segundos após|Textos de ajuda/.test(r.t),'Configurações: ⓘ em Aparência, Modo foco, Backup e Versões; sem as explicações '+JSON.stringify(r.ids))}
/* bandeira: a pergunta fica, a explicação vai para a ajuda das Questões */
await ev(id=>{tab='qz';ui.qcad=id;render()},D.id);await W(200);await x.act('qall',D.id);await W(300);await ev(()=>{ui.qz.fim=false;qAns('C')});await W(200);await ev(()=>{const b=document.querySelector('.qzd [data-act=qfix]');b&&b.click()});await W(250);
r3:{const t=await ev(()=>(document.querySelector('.qzfix')||{}).textContent||'');ok(/Qual é o gabarito certo\?/.test(t)&&!/Use quando a IA errou/.test(t),'bandeira: só a pergunta '+t.slice(0,60))}
await ev(()=>{ui.qz=null;render()});
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.slice(0,2).join(' | '));
await b.close();process.exit(bad?1:0);
