/* Fotos do número clicável: janela da revisão por questões (e a janelinha aberta por cima dela) e o "Resolver tudo" do caderno.
   Uso: node lint/fotos-qn.mjs <dados.json> [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const [F,WD]=process.argv.slice(2);const w=+(WD||390);
const S0=JSON.parse(fs.readFileSync(F,'utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.rq;delete S0.qnow;
S0.subjects.push({id:'qx',name:'Teste Q',goal:60,topics:[{id:'t1',name:'Tópico Um',done:false,links:[]}]});
const T=['Classes de palavras','Concordância','Regência'];const QJ=JSON.stringify(T.flatMap((tp,ti)=>[...Array(15)].map((_,j)=>({numero:ti*15+j+1,disciplina:'Teste Q',topico:tp,tipo:'CE',texto_base:null,comando:'Julgue o item.',enunciado:`${tp}: afirmação ${j+1}.`,alternativas:null,gabarito:j%2?'E':'C',comentario:{por_que_certa:'Explicação.',onde_esta_o_erro:null,o_correto_e:null,alternativas_erradas:null}}))));
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const study=n=>ev(n=>{S.sel.subj='qx';S.sel.groups=[{id:'g'+n,nt:'Tópico Um',rows:[{id:'r'+n,kind:'aula',name:'Aula '+n,link:''}]}];addSession(30);save();render()},n);
await ev(()=>{S.rq={on:true,iv:[1,4,8],b:{},hold:[]};if(S.srv)S.srv.on=false;save()});await study(1);await W(150);
const cid=await ev(j=>{const k=rqSesAll('qx')[0].k,id=uid(),P=qParse(j);qcL().push({id,subj:'qx',ses:k,nome:'Caderno da sessão 1',n:0,ce:0,me:0,d:today()});qSave(id,{qs:P.qs});save();return id},QJ);
await study(2);await W(150);await ev(()=>{const b=document.querySelector('#undo [data-act=rqreg]');b&&b.click()});await W(400);
await ev(()=>{const e=document.querySelector('[data-f=rqreg] .rqcad');e&&e.scrollIntoView({block:'center'})});await W(200);await p.screenshot({path:`saida/qn-rq-${w}.png`});
await ev(()=>document.querySelector('[data-f=rqreg] .rqcad .qnb').click());await W(300);await p.screenshot({path:`saida/qn-rq-janela-${w}.png`});
await ev(()=>document.querySelector('.qndlg [data-act=qnw][data-d="1"]').click());await W(150);await ev(()=>document.querySelector('.qndlg [data-act=qnok]').click());await W(300);
await ev(()=>{const e=document.querySelector('[data-f=rqreg] .rqcad');e&&e.scrollIntoView({block:'center'})});await W(200);await p.screenshot({path:`saida/qn-rq-volta-${w}.png`});
console.log('linha rq:',await ev(()=>{const c=document.querySelector('[data-f=rqreg] .rqcad');return c?c.textContent.replace(/\s+/g,' '):null}));
await ev(c=>{ui.rqreg=null;tab='qz';ui.qcad=c;S.qnow=S.qnow||{};S.qnow[c+'|cad']=20;render()},cid);await W(300);await ev(()=>{const e=document.querySelector('.qzca');e&&e.scrollIntoView({block:'center'})});await W(200);await p.screenshot({path:`saida/qn-caderno-${w}.png`});
console.log(errs.length?'ERROS '+errs.join(' | '):'sem erros');await b.close();
