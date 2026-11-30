/* Check final, ações sem teste (5): Questões e backup.
   - Bateria com gabarito no fim, saída no meio: "Descartar" (qzdisc) apaga o que foi marcado, com Desfazer.
   - Resolvendo: bandeira ⚑ e Cancelar (qfix, qfixx); Editar questão e fechar tocando fora (qeqx).
   - Novo caderno: "Abrir arquivo .json" (qfile) lê o arquivo; "Dividir pelas revisões" (qimpdist); fechar tocando fora (qimpx);
     Copiar de outro plano e Voltar (qcp, qcpx), quando há outro plano com caderno.
   - Editar caderno › Excluir questões: fechar tocando fora (qdxx).
   - Restaurar backup pelo botão (bkin): o arquivo volta os dados.
   - Recarregar a página na aba Questões (e Revisão, Estatísticas) continua nela.
   Uso: node lint/acoes5.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';import path from 'path';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];S0.progress={};delete S0.qc;delete S0.qa;delete S0.qzp;delete S0.qnow;S0.qfim={rv:false,cad:true};
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const tap=async(a,id)=>{const r=await ev(([a,id])=>{const e=[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].filter(e=>e.getClientRects().length).pop();if(e)e.click();return e?(e.dataset.id||true):false},[a,id]);await W(260);return r};
const has=(a,id)=>ev(([a,id])=>[...document.querySelectorAll(`[data-act="${a}"]`+(id!=null?`[data-id="${CSS.escape(id)}"]`:''))].some(e=>e.getClientRects().length),[a,id]);
const ovx=async a=>{const r=await ev(a=>{const e=document.querySelector(`.ov[data-act="${a}"]`);if(e)e.click();return !!e},a);await W(260);return r};
const J=JSON.stringify([1,2,3,4].map(i=>({numero:i,disciplina:'X',topico:'Tópico '+(i%2+1),tipo:'CE',enunciado:'Item '+i+' do check final.',gabarito:i%2?'C':'E'})));
const cad=await ev(j=>{const s=actives()[0],id=uid(),P=qPrev({txt:j});qcL().push({id,subj:s.of||s.id,nome:'Caderno ações',n:P.qs.length,ce:4,me:0,d:today()});qSave(id,{qs:P.qs});qcL().forEach(m=>m.qsh=false);tab='qz';ui.qcad=id;save();render();return id},J);await W(300);
/* gabarito no fim: sair no meio e Descartar */
await x.act('qall',cad);await W(300);if(await has('qzfim','1'))await tap('qzfim','1');await ev(()=>qAns('C'));await W(200);await x.act('qnext');await W(200);await ev(()=>qAns('E'));await W(200);
await x.act('qzx');await W(300);
ok(await ev(c=>!!(S.qzp&&S.qzp[c+'|cad'])&&!!document.querySelector('.qzdr [data-act=qzdisc]'),cad),'saiu no meio: "Continuar" e "Descartar"');
await tap('qzdisc');ok(await ev(c=>!(S.qzp&&S.qzp[c+'|cad'])&&!document.querySelector('.qzdr'),cad),'Descartar apaga a bateria não entregue');
ok(/Desfazer/.test(await ev(()=>document.body.innerText)),'com Desfazer');
await ev(()=>{S.qfim={rv:false,cad:false};save()});
/* resolvendo: bandeira e editar */
await x.act('qall',cad);await W(300);await ev(()=>qAns('C'));await W(250);
if(await has('qfix')){await tap('qfix');ok(await ev(()=>ui.qz&&ui.qz.fix),'bandeira ⚑: abre a correção do gabarito');await tap('qfixx');ok(await ev(()=>ui.qz&&!ui.qz.fix),'Cancelar fecha a correção')}else ok(false,'bandeira ⚑ não aparece');
await ev(()=>{ui.qz.fix=true;render()});await W(200);
if(await has('qeqgo')){await tap('qeqgo');ok(await ev(()=>!!ui.qeq),'"Erro no texto?" abre Editar questão');await ovx('qeqx');ok(await ev(()=>!ui.qeq),'tocar fora fecha Editar questão')}else ok(false,'"Erro no texto?" não aparece');
await ev(()=>{ui.qz=null;ui.qeq=null;render()});await W(250);
/* novo caderno: arquivo, dividir, fechar */
await ev(()=>{tab='ciclo';ui.qcad=null;render()});await W(250);
{const id=await ev(()=>actives()[0].id);await tap('rreg',id);await W(200);await ev(()=>{const g=S.sel.groups[0];if(!g.rows.length)g.rows.push({id:uid(),kind:'aula',name:'',link:'',q:''});g.nt='Tópico 1';g.rows[0].name='Aula 1';render()});await x.fill('#modal input[name=m]','0h40');await x.submit('#modal form[data-f=man]');await W(300)}
ok(await ev(()=>S.sessions.length===1),'um estudo registrado (para ligar o caderno à sessão)');
await ev(()=>{tab='qz';render()});await W(250);
const sid=await ev(()=>{const s=actives()[0];return s.of||s.id});
await ev(s=>{ui.qcad=null;render()},sid);await W(200);
if(!await tap('qnew',sid)){await ev(s=>{ui.qimp={subj:s,cad:null,ses:'',nome:'',txt:''};render()},sid);await W(250)}
const fp=path.resolve('saida/acoes5-questoes.json');fs.writeFileSync(fp,J.replace(/do check final/g,'do arquivo'));
const [fc]=await Promise.all([p.waitForFileChooser({timeout:5000}),tap('qfile')]);await fc.accept([fp]);await W(900);
ok(await ev(()=>ui.qimp&&/do arquivo/.test(((ui.qimp.bl||[])[ui.qimp.bi||0]||ui.qimp).txt||'')&&/4 questões lidas/.test((document.querySelector('.qzpv')||{}).innerText||'')),'"Abrir arquivo .json": o texto vem do arquivo e a prévia lê 4');
await ev(()=>{const o=document.querySelector('.sfb[data-id=qzse]');o&&o.click()});await W(200);await ev(()=>{const e=[...document.querySelectorAll('[data-act=spick][data-id^="qzse:"]')].find(e=>e.dataset.id!=='qzse:');e&&e.click()});await W(300);
if(await has('qimpdist','ord')){await tap('qimpdist','ord');ok(await ev(()=>ui.qimp.dist==='ord'),'"Na ordem do caderno" escolhido');await tap('qimpdist','tp');ok(await ev(()=>ui.qimp.dist==='tp'),'"Intercalada por tópico" de novo')}
else ok(false,'"Dividir pelas revisões" não aparece com a sessão ligada');
if(await has('qcp')){await tap('qcp');ok(await ev(()=>ui.qimp.cp===true),'Copiar de outro plano abre');await tap('qcpx');ok(await ev(()=>ui.qimp&&!ui.qimp.cp),'Voltar para Novo caderno')}
await ovx('qimpx');ok(await ev(()=>!ui.qimp),'tocar fora fecha Novo caderno');
/* editar caderno › excluir questões: fechar */
await ev(c=>{const m=qcM(c);ui.qed={id:c,nome:m.nome,ses:''};render()},cad);await W(250);
if(await has('qdxgo',cad)){await tap('qdxgo',cad);ok(await ev(()=>!!ui.qdx),'Excluir questões abre');await ovx('qdxx');ok(await ev(()=>!ui.qdx),'tocar fora fecha')}else ok(false,'Excluir questões não aparece no Editar caderno');
await ev(()=>{ui.qed=null;ui.qedBack=null;render()});await W(200);
/* (qns e qnr, "Quantas fazer agora", não aparecem: qnUI não é usada em nenhuma tela) */
/* restaurar backup pelo botão */
const bk=await ev(()=>new Promise(res=>{const U=URL.createObjectURL;URL.createObjectURL=bl=>{bl.text().then(res);URL.createObjectURL=U;return U(bl)};const A=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){HTMLAnchorElement.prototype.click=A};bkOut()}));
const bp=path.resolve('saida/acoes5-backup.json');fs.writeFileSync(bp,bk);
const n0=await ev(()=>qcL().length);await ev(()=>{qcL().forEach(m=>{localStorage.removeItem('ciclo-q-'+m.id);delete QC[m.id]});S.qc=[];save();render()});
await ev(()=>{tab='cfg';render()});await W(300);
let bt=await has('bkin');if(!bt){await ev(()=>{const e=document.querySelector('[data-act=menu],[data-act=mnopen],[data-act=more]');e&&e.click()});await W(250);bt=await has('bkin')}
if(!bt){/* o botão fica nos ajustes: procura em qualquer tela aberta */for(const a of ['sett','cfg','about','info']){if(await has(a)){await tap(a);if(await has('bkin')){bt=true;break}}}}
if(bt){const [fc2]=await Promise.all([p.waitForFileChooser({timeout:5000}),tap('bkin')]);await fc2.accept([bp]);await W(1300);
 ok(await ev(n=>qcL().length===n&&(qLoad(qcL()[0].id)||{qs:[]}).qs.length===4,n0),'Restaurar backup: os cadernos voltam')}
else ok(false,'botão "Restaurar backup" não achado');
/* recarregar na aba Questões continua nela (check final: voltava ao Ciclo) */
for(const t of ['qz','rev','st']){await ev(t=>{const e=[...document.querySelectorAll(`[data-tab=${t}]`)].find(e=>e.getClientRects().length);e&&e.click()},t);await W(300);await p.reload();await W(800);ok(await ev(()=>tab)===t,'recarregar na aba '+t+' continua nela')}
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
