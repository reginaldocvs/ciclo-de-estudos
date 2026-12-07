/* Fotos do caderno em várias sessões (rodadas): Novo caderno com o aviso da rodada anterior, Editar caderno com Outras sessões, caderno com as revisões por sessão.
   Uso: node lint/fotos-rodadas.mjs [larguras=390,320,1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const WS=(process.argv[2]||'390,320,1280').split(',').map(Number);
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;delete S0.qc;delete S0.qa;delete S0.rq;
S0.subjects.push({id:'qx',name:'Português',goal:60,topics:[{id:'t1',name:'Crase',done:false,links:[]},{id:'t2',name:'Regência',done:false,links:[]}]});
const QJ=JSON.stringify([...Array(30)].map((_,j)=>({numero:j+1,disciplina:'Português',topico:j%2?'Crase - Casos proibidos':'Crase - Regra geral',tipo:'CE',enunciado:`Afirmação ${j+1} sobre crase.`,gabarito:j%2?'E':'C'})));
for(const w of WS){
 const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
 const study=(n,t)=>ev(([n,t])=>{S.sel.subj='qx';S.sel.groups=[{id:'g'+n,nt:t,rows:[{id:'r'+n,kind:'aula',name:'Aula '+n,link:''}]}];addSession(30);save();render()},[n,t]);
 await ev(()=>{S.rq={on:true,iv:[1,4,8],b:{},hold:[]};if(S.srv)S.srv.on=false;save()});
 await study(1,'Crase');await W(100);
 const cid=await ev(j=>{const k=rqSesAll('qx')[0].k,id=uid(),P=qParse(j);qcL().push({id,subj:'qx',ses:k,nome:'Crase · rodada 1',n:30,ce:30,me:0,d:today()});qSave(id,{qs:P.qs});save();return id},QJ);
 await study(2,'Regência');await W(100);await study(3,'Crase');await W(100);
 const K=await ev(()=>rqSesAll('qx').map(o=>o.k));
 const shot=async n=>{await ev(()=>hideUndo());await W(250);const r=await ev(()=>{const d=document.querySelector('#modal .dlg');if(!d)return 0;d.style.maxHeight='none';return d.scrollHeight});if(r)await p.setViewport({width:w,height:Math.max(w<500?844:900,r+80),deviceScaleFactor:1});await W(250);await p.screenshot({path:`saida/rodadas-${n}-${w}.png`});await p.setViewport({width:w,height:w<500?844:900,deviceScaleFactor:1});await W(150)};
 /* Novo caderno na sessão 3 (mesmo tópico da 1, que já tem caderno) */
 await ev(k=>{tab='qz';ui.qcad=null;ui.qimp={subj:'qx',cad:null,ses:k,nome:'',txt:''};render()},K[2]);await shot('1-novo');
 /* Editar caderno: lista para ligar outra sessão (a 3, do mesmo tópico, primeiro) */
 await ev(id=>{ui.qimp=null;ui.qcad=id;const m=qcM(id);ui.qed={id,nome:m.nome,ses:m.ses,sx:[]};ui.dd='s:qzsx';render()},cid);await shot('2-editar-lista');
 await ev(k=>{ui.dd=null;ui.qed.sx=[k];render()},K[2]);await shot('3-editar-ligada');
 await ev(()=>document.querySelector('[data-f=qed]').requestSubmit());await W(300);
 await ev(()=>{ui.qed=null;render();hideUndo();scrollTo(0,0)});await W(200);await p.screenshot({path:`saida/rodadas-4-caderno-${w}.png`,fullPage:true});
 console.log(w,'sem erros',!errs.length,errs.slice(0,2).join(' | '),await ev(id=>JSON.stringify({sx:qcM(id).sx,cad3:!!qCadOf(rqSesAll('qx')[2].k)}),cid));
 await b.close()}
