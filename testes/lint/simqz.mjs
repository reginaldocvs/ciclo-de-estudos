/* Simulação de Questões ao longo dos dias (com os dados reais, cópia):
   - dia 1: um caderno para cada uma de 3 disciplinas (CE e ME, comentário do professor, uma sem gabarito) e um avulso (disciplinas pelo nome, uma fora do plano);
   - todo dia: 2 a 3 baterias, no modo "a cada questão" ou "no fim" (sorteado); às vezes sai no meio; no dia seguinte, Continuar ou começa outra (descarta);
     às vezes corrige um gabarito pela bandeira;
   - revisão por questões com caderno ligado à sessão: uma sessão de estudo por dia na disciplina; quando vence uma parte, abre a janela da revisão,
     resolve a parte pelo app (modo sorteado, às vezes sai no meio e volta: o "no fim" retoma), registra; confere a parte fixada, a linha no Desempenho,
     o resultado nos acertos e as erradas das partes anteriores voltando na seguinte;
   - a cada 3 dias: monta um simulado pela janela (quantidades sorteadas, às vezes com 1 minuto de prova) e faz; às vezes deixa o tempo acabar.
   - excluir questão (desde 2026-11-29): a cada 4 dias, exclui uma questão pelo Editar questão num caderno (às vezes com "Excluir lá também", no avulso
     colado duas vezes) e às vezes desfaz; a cada 5 dias, exclui uma do caderno ligado à revisão e desfaz (as partes voltam iguais). Confere respostas,
     caderno de erros, simulados e as cópias.
   Confere todo dia: respostas guardadas (até 5 por questão, datas, certo/errado), o resultado de cada bateria no Desempenho (uma linha por bateria, sem duplicar),
   rascunhos do "no fim" só onde deve, o caderno de erros (marcador às vezes, entrada automática com 2 erros, saída com 2 acertos, regra rígida), respostas do simulado também na origem, Estatísticas sem contar duas vezes, tela de Questões sem rolagem para o lado e sem erros.
   Check final: FROM=1 (relógio depois da última sessão dos dados, para o estado do simzero) e IMPUI=1 (importação pela tela no dia 1 e backup e volta no fim).
   Uso: [FROM=1] [IMPUI=1] node lint/simqz.mjs <dados.json> [dias=14] [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const [F,ND='14',WD='390']=process.argv.slice(2);const w=+WD,ND_=+ND;let bad=0,nok=0;const fails=[];
const ok=(c,m)=>{if(c)nok++;else{bad++;fails.push(m);console.log('FALHA '+m)}};
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
const S0=JSON.parse(fs.readFileSync(F,'utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.paused={};delete S0.rv;delete S0.qc;delete S0.qa;delete S0.qzp;delete S0.qfim;delete S0.qh;S0.rvf=null;
/* FROM=1 (check final): os dados vêm de uma simulação que avançou o relógio (simzero); começa no dia seguinte à última sessão */
const FKO=process.env.FROM?(()=>{const D=(S0.sessions||[]).map(x=>x.date).filter(d=>/^\d{4}-\d\d-\d\d/.test(d||'')).sort(),t=D.length?Date.parse(D[D.length-1].slice(0,10)+'T12:00:00')+86400000-Date.now():0;return t>0?t:0})():0;
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1',...(FKO?{'__fkoff':String(FKO)}:{})},w,h:w<500?844:900});if(FKO)console.log('relógio: +'+Math.round(FKO/86400000)+' dias');const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const adv=ms=>ev(ms=>localStorage.setItem('__fkoff',String((+(localStorage.getItem('__fkoff')||0))+ms)),ms);
const click=async(sel,wait=150)=>{const r=await ev(s=>{const e=document.querySelector(s);if(!e)return false;e.click();return true},sel);await W(wait);return r};
/* ---------- dia 1: cadernos ---------- */
const mkJ=(sn,n,dis)=>JSON.stringify(Array.from({length:n},(_,i)=>{const me=i%3===2,g=i===n-1&&sn==='0'?null:me?pick(['A','B','C','D']):pick(['C','E']);
 return {numero:i+1,disciplina:dis?dis(i):'X',topico:'Tópico '+(i%3+1),...(i%4===3?{}:{aula:`Aula ${String(9+i%2).padStart(2,'0')} - Assunto ${i%2} (Bloco ${9+i%2})`}),tipo:me?'ME':'CE',nivel:pick(['fácil','médio','difícil']),texto_base:null,comando:me?'Assinale.':'Julgue o item.',enunciado:`Sim ${sn} questão ${i+1}: enunciado de teste número ${i+1}.`,alternativas:me?{A:'alfa '+i,B:'beta '+i,C:'gama '+i,D:'delta '+i}:null,gabarito:g,comentario:{por_que_certa:'Porque sim.',onde_esta_o_erro:null,o_correto_e:null,alternativas_erradas:null,comentario_do_arquivo:i%4===0?'Comentário do professor '+i:null}}}));
const C=await ev(([j0,j1,j2])=>{const L=qSubs().slice(0,3),out=[];[j0,j1,j2].forEach((j,k)=>{const s=L[k%L.length],id=uid(),P=qPrev({txt:j});qcL().push({id,subj:s.id,nome:'Sim caderno '+(k+1),n:P.qs.length,ce:0,me:0,d:today()});qSave(id,{qs:P.qs});out.push(id)});save();return {cads:out,names:L.map(s=>s.name)}},[mkJ('0',8),mkJ('1',8),mkJ('2',6)]);
const avJ=mkJ('av',6,i=>i===5?'Matéria Fora do Plano':C.names[i%C.names.length].toUpperCase());
const AV=await ev(j=>{const id=uid(),P=qPrev({txt:j});qcL().push({id,subj:QAV,nome:'Avulso sim',n:P.qs.length,ce:0,me:0,d:today()});qSave(id,{qs:P.qs});save();return id},avJ);
const cads=[...C.cads,AV];
/* o mesmo JSON do avulso colado de novo (para o "Excluir lá também") */
const AV2=await ev(j=>{const id=uid(),P=qPrev({txt:j});qcL().push({id,subj:QAV,nome:'Avulso repetido',n:P.qs.length,ce:0,me:0,d:today()});qSave(id,{qs:P.qs});save();return id},avJ);
/* caderno com "capítulo - assunto" e trechos destacados [[ ]] (desde 2026-12-01), para o conferente da cobertura e do destaque (cobDay) */
const capJ=JSON.stringify(Array.from({length:24},(_,i)=>{const ci=i<12?0:i<18?1:i<21?2:3,c=['Formação de palavras','Pronome','Verbo','Crase'][ci],a=[['Sufixal','Prefixal','Parassintética'][i%3],['Pessoal','Relativo'][i%2],'',''][ci];
 return {numero:i+1,disciplina:'X',topico:a?c+' - '+a:c,tipo:'CE',enunciado:`Cap ${i+1}: no trecho “o [[termo${i+1}]] destacado”, o termo é substantivo.`,gabarito:pick(['C','E'])}}));
const CAP=await ev(j=>{const s=qSubs()[0],id=uid(),P=qPrev({txt:j});qcL().push({id,subj:s.id,nome:'Sim capítulos',n:P.qs.length,ce:P.ce,me:P.me,d:today()});qSave(id,{qs:P.qs});save();return id},capJ);
const COBV={dv:0,agora:0,sim:0,hl:0};
/* IMPUI=1 (check final): um caderno pela janela Novo caderno, colando um bloco com os erros típicos do Gemini; depois Acrescentar com "+ Outro bloco" */
const UIV={imp:0,add:0};
if(process.env.IMPUI){
 const sid=await ev(()=>qSubs()[0].id),av1=JSON.parse(avJ)[0].enunciado;
 const raw='[\n {\n  "numero": 1,\n  "tipo": "CE",\n  "topico": "Jornada",\n  "enunciado": "Jornada questão um: afirmação para julgar.",\n  "gabarito": "C",\n  "comentario": {\n   "por_que_certa": “porque a regra diz assim”, segundo a aula.",\n   "comentario_do_arquivo": null\n  }\n },\n'+
  ' {"numero": 2, "tipo": "ME", "topico": "Jornada", "comando": "Jornada questão dois: o texto veio só no comando; assinale a correta.", "enunciado": "", "alternativas": {"A": "um", "B": "dois", "C": "três", "D": "quatro"}, "gabarito": "B"},\n'+
  ' {"numero": 3, "tipo": "CE", "topico": "Jornada", "enunciado": "Jornada questão um: afirmação para julgar.", "gabarito": "C"},\n'+
  ' {"numero": 4, "tipo": "CE", "topico": "Jornada", "enunciado": "Jornada questão quatro: comentário com reticências.", "gabarito": "E", "comentario": {"comentario_do_arquivo": "O professor começa assim... e o resto não veio.\\nErrado."}},\n'+
  ' {"numero": 5, "tipo": "CE", "topico": "Jornada", "enunciado": '+JSON.stringify(av1)+', "gabarito": "C"}\n]';
 const put=async t=>{await ev(t=>{const e=[...document.querySelectorAll('#modal textarea[name=qj]')].pop();e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}))},t);await W(700)};
 await ev(()=>{tab='qz';ui.qcad=null;ui.qz=null;render()});await W(200);
 if(!await click(`[data-act=qnew][data-id="${sid}"]`,300)){await ev(s=>{ui.qimp={subj:s,cad:null,ses:'',nome:'',txt:''};render()},sid);await W(300)}
 await put(raw);
 const pv=await ev(()=>{const e=document.querySelector('.qzpv');return e?e.innerText:''});
 ok(/4 questões lidas/.test(pv)&&/1 repetida/.test(pv)&&/Na questão 4, o comentário do professor tem reticências/.test(pv)&&/A questão 5 já está em/.test(pv),'importar pela tela: a prévia lê 4 (aspa curva consertada), 1 repetida, avisa as reticências e a que já está no avulso '+JSON.stringify(pv));
 await ev(()=>{const n=document.querySelector('#modal [name=qn]');if(n){n.value='Jornada pela tela';n.dispatchEvent(new Event('input',{bubbles:true}))}document.querySelector('#modal form[data-f=qimp]').requestSubmit()});await W(400);
 const UIC=await ev(()=>ui.qcad);
 const sv=await ev(([c,a1])=>{const o=qLoad(c);if(!o)return null;const q=n=>o.qs.find(x=>x.n===n),tw=[...qcL()].filter(m=>m.subj===QAV).flatMap(m=>qLoad(m.id).qs.filter(x=>x.en===a1).map(x=>x.id));
  return {n:o.qs.length,oe:(q(1).c||{}).pq,en2:q(2).en,cm2:q(2).cm,lk5:q(5).lk,tw}},[UIC,av1]);
 ok(sv&&sv.n===4&&/^“porque/.test(sv.oe||'')&&/só no comando/.test(sv.en2)&&!sv.cm2&&sv.tw.includes(sv.lk5),'importar pela tela: salva 4, com a aspa consertada, o texto do comando no enunciado e a 5 ligada à do avulso '+JSON.stringify(sv));UIV.imp++;
 /* Acrescentar com "+ Outro bloco" */
 await ev(c=>{const m=qcM(c);ui.qed={id:c,nome:m.nome,ses:''};render()},UIC);await W(250);
 if(!await click('#modal [data-act=qedmore]',300))ok(false,'Editar caderno: sem "Acrescentar"');
 await put(JSON.stringify([{numero:1,tipo:'CE',topico:'Jornada',enunciado:'Jornada bloco 1: primeira nova.',gabarito:'E'},{numero:2,tipo:'CE',topico:'Jornada',enunciado:'Jornada bloco 1: segunda nova.',gabarito:'C'}]));
 if(!await click('#modal [data-act=qbadd]',300))ok(false,'Acrescentar: sem "+ Outro bloco"');
 await put(JSON.stringify([{numero:1,tipo:'CE',topico:'Jornada',enunciado:'Jornada bloco 2: terceira nova.',gabarito:'C'},{numero:2,tipo:'CE',topico:'Jornada',enunciado:'Jornada bloco 1: segunda nova.',gabarito:'C'}]));
 await ev(()=>document.querySelector('#modal form[data-f=qimp]').requestSubmit());await W(400);
 const na=await ev(c=>(qLoad(c)||{qs:[]}).qs.length,UIC);
 ok(na===7,`Acrescentar em dois blocos: 3 novas (a repetida do bloco 2 fica de fora), o caderno fica com 7 (tem ${na})`);UIV.add++;
 await ev(()=>{ui.qimp=null;ui.qed=null;ui.qcad=null;render()});cads.push(UIC);
}
/* revisão por questões: liga, registra a 1ª sessão da disciplina do caderno 1 e liga o caderno a ela */
const RQS=await ev(c=>{S.rq={on:true,iv:[1,4,8],b:{},hold:[]};const m=qcM(c),s=S.subjects.find(x=>x.id===m.subj);s.topics=s.topics||[];if(!s.topics.length)s.topics.push({id:'tsq',name:'Tópico da simulação',done:false,links:[]});
 const st=()=>{const t=s.topics[0];S.sel.subj=s.id;S.sel.groups=[{id:uid(),nt:t.name,tid:t.id,rows:[{id:uid(),kind:'aula',name:'Aula '+(S.sessions.length+1),link:''}]}];addSession(30)};st();window.__rqst=st;
 const k=qSesL(s.id)[0];m.ses=k?k.k:null;save();render();return {sid:s.id,cad:c,ses:m.ses}},C.cads[0]);
ok(!!RQS.ses,'revisão por questões: caderno 1 ligado à sessão '+JSON.stringify(RQS));
/* regra de "agora" e "atrasada" (desde 2026-11-27): a revisão é feita durante a sessão; registrada a sessão sem ela, fica atrasada.
   Confere a regra e que a aba Revisão › Questões e a Revisão de hoje dizem o mesmo que a fila */
const RQV={n:0,late:0,ag:0};const ROD={k:null,n:0}; /* rodada (desde 2026-12-06): no dia 6, o caderno 1 é ligado também à sessão nova do mesmo tópico, pelo Editar caderno */
async function rqLate(day,fase){const r=await ev(async sid=>{const L=rqSes(sid),O=rqOpen(sid,L),D=rqDue(sid),c=L.length-(O.part?1:0),iv=rqIv(),bad=[];
  D.forEach(z=>z.ks.forEach(i=>{const N=z.m+iv[i],lt=N<=c||(S.rq.hold||[]).some(h=>h.k===z.o.k&&h.i===i);if(lt&&!z.late)bad.push(`sessão ${z.m} ${i+1}ª: devia estar atrasada`)}));
  if(!O.part&&!O.run&&D.some(z=>!z.late))bad.push('sem sessão em andamento, nada pode estar "agora"');
  tab='rev';ui.rvt='questoes';render();await new Promise(r=>setTimeout(r,120));
  const b=srBase({subj:sid}),card=[...document.querySelectorAll('.rqsc')].find(e=>e.textContent.includes(nm(b)));
  if(card)D.forEach(z=>{const row=[...card.querySelectorAll('.rqsr')].find(r=>r.querySelector('b')&&r.querySelector('b').textContent==='Sessão '+z.m);if(!row)return;z.ks.forEach(i=>{const k=[...row.querySelectorAll('.rqk')][i];if(!k)return;const N=z.m+iv[i],lt=N<=c||(S.rq.hold||[]).some(h=>h.k===z.o.k&&h.i===i),t=k.textContent;if(lt?!/atrasada/.test(t):!/agora/.test(t))bad.push(`aba: sessão ${z.m} ${i+1}ª mostra "${t}"`)})}); /* cada vez com a sua etiqueta: a mesma sessão pode ter uma atrasada e outra de agora */
  tab='ciclo';render();await new Promise(r=>setTimeout(r,120));
  const ln=[...document.querySelectorAll('.edrvs .edrvq')].find(e=>e.querySelector('.edrvn').textContent===nm(b)),bt=ln&&ln.closest('.edrv').querySelector('.lnk');
  if(bt&&D.length&&(D.some(z=>z.late)?bt.textContent!=='atrasada':bt.textContent!=='hoje'))bad.push(`Revisão de hoje: "${bt.textContent}"`);
  return {n:D.length,late:D.filter(z=>z.late).length,open:O,bad}},RQS.sid);
 RQV.n+=r.n;RQV.late+=r.late;RQV.ag+=r.n-r.late;ok(!r.bad.length,`dia ${day} (${fase}): revisão por questões ${r.late}/${r.n} atrasadas, aba e Revisão de hoje de acordo `+(r.bad.length?JSON.stringify(r):''));return r}
async function rqDay(day){
 /* sessão em andamento: o relógio ligado na posição da disciplina traz as revisões de agora (a meta da posição sobe só durante a conferência, para ela ficar em andamento) */
 const on=await ev(sid=>{const x=actives().find(x=>(srBase({subj:x.id})||{}).id===sid);if(!x)return null;const g0=x.goal;x.goal=prog(x.id)+60;S.sel.subj=x.id;S.timer={running:true,start:Date.now()-60000,acc:0};render();return {id:x.id,g0}},RQS.sid);
 if(on){await rqLate(day,'sessão em andamento');await ev(o=>{S.timer={running:false,start:0,acc:0};actives().find(x=>x.id===o.id).goal=o.g0;render()},on)}
 await ev(()=>{try{window.__rqst()}catch(e){}save();render()});await W(150);await rqLate(day,'sessão registrada');
 if(day>=6&&!ROD.k){await ev(c=>{ui.qz=null;tab='qz';ui.qcad=c;const m=qcM(c);ui.qed={id:c,nome:m.nome,ses:m.ses||'',sx:(m.sx||[]).slice()};render()},RQS.cad);await W(200);
  const k=await ev(()=>{const e=document.querySelector('.sfb[data-id=qzsx]');if(!e)return null;e.click();const o=[...document.querySelectorAll('[data-act=spick][data-id^="qzsx:"]')].find(b=>/mesmo tópico$/.test(b.textContent.trim()));if(!o)return null;const k=o.dataset.id.slice(5);o.click();return k});await W(200);
  if(k){await ev(()=>document.querySelector('[data-f=qed]').requestSubmit());await W(250);const r=await ev(([c,k])=>({of:(qCadOf(k)||{}).id===c,sx:(qcM(c).sx||[]).includes(k)}),[RQS.cad,k]);ok(r.of&&r.sx,`dia ${day}: rodada: caderno 1 ligado também à sessão nova do mesmo tópico `+JSON.stringify(r));if(r.of)ROD.k=k}
  else{ok(false,`dia ${day}: rodada: Editar caderno sem sessão do mesmo tópico para ligar`);await ev(()=>{ui.dd=null;render()})}
  await ev(()=>{ui.qed=null;ui.dd=null;render()})}
 const due=await ev(sid=>rqDue(sid).map(z=>({k:z.o.k,i:z.i})),RQS.sid);const mine=due.filter(z=>z.k===RQS.ses||z.k===ROD.k);if(!mine.length)return;
 const z0=mine.find(z=>z.k===ROD.k&&rnd()<0.6)||mine[0],SK=z0.k,i=z0.i,ck0=await ev(([c,i,k])=>{const m=qcM(c),T=qTops(m);return `${c}:${i}:${T[0]?T[0].t:''}:${k}`},[RQS.cad,i,SK]);
 const prevW=await ev(([c,i,k])=>{const P=qPartsOf(c,'q',k);return P.slice(0,i).flat().filter(id=>{const l=qLast(c,id);return l&&!l.ok})},[RQS.cad,i,SK]);
 await ev(sid=>{tab='rev';ui.rqreg=sid;ui.qz=null;render()},RQS.sid);await W(250);
 const go=()=>ev(ck=>{const b=[...document.querySelectorAll('[data-act=rqcadgo]')].find(b=>b.dataset.id===ck);if(!b)return false;b.click();return true},ck0);
 if(!await go()){ok(false,`dia ${day}: janela da revisão sem "Resolver" para a parte ${i+1}`);await ev(()=>{ui.rqreg=null;render()});return}await W(250);
 const ids=await ev(()=>ui.qz?ui.qz.ids.slice():[]);ok(prevW.every(id=>ids.includes(id)),`dia ${day}: ${i+1}ª revisão traz as ${prevW.length} erradas das partes anteriores`);
 const fim=rnd()<0.5;if(await ev(()=>!!document.querySelector('.qzgm [data-act=qzfim]')))await click(`.qzgm [data-act=qzfim][data-id="${fim?1:0}"]`);const F=await ev(()=>!!ui.qz.fim);
 let n=ids.length,quit=F&&n>1&&rnd()<0.4,an=0;
 for(let j=0;j<n;j++){await ev(j=>{ui.qz.i=j;render()},j);await answer();an++;
  if(quit&&j===0){await click('[data-act=qzx]',200);await ev(sid=>{ui.rqreg=sid;render()},RQS.sid);await W(200);await go();await W(250);
   const r=await ev(()=>({fim:!!ui.qz.fim,ans:Object.keys(ui.qz.ans||{}).length}));ok(r.fim&&r.ans===1,`dia ${day}: revisão "no fim": sair e voltar retoma com a resposta marcada `+JSON.stringify(r));quit=false}}
 if(F){await ev(()=>{ui.qz.i=ui.qz.ids.length-1;render()});await click('.qznav [data-act=qzent]',250);if(await ev(()=>!!document.querySelector('.qzentq')))await click('[data-act=qzentok]',250)}
 else{await ev(()=>{ui.qz.i=ui.qz.ids.length-1;render()});await click('.qznav [data-act=qnext]',250)}
 const r0=await recs(RQS.cad);await click('[data-act=qzx]',250);
 const res=await ev(ck=>(ui.rqcad||{})[ck]||null,ck0);ok(!!res,`dia ${day}: resultado da parte ${i+1} esperando na janela `+JSON.stringify(res));
 await ev(sid=>{ui.rqreg=sid;render()},RQS.sid);await W(200);
 const fv=await ev(([k,i])=>{const pre=k+'|'+i+'|',A=[...document.querySelectorAll('[data-f=rqreg] input[name^="qa-"]')].find(e=>(e.dataset.rk||'').startsWith(pre)),T=[...document.querySelectorAll('[data-f=rqreg] input[name^="qt-"]')].find(e=>(e.dataset.rk||'').startsWith(pre));return {a:A&&A.value,t:T&&T.value}},[SK,i]);
 if(res)ok(+fv.a===res.ok&&+fv.t===res.a,`dia ${day}: o resultado do caderno preenche os acertos da revisão `+JSON.stringify({fv,res}));
 await ev(()=>document.querySelector('[data-f=rqreg]').requestSubmit());await W(400);
 const R=await ev(([c,i,ck,k])=>{const m=qcM(c),H=((S.qh||{})[c]||[]),ex=k!==m.ses;return {pd:!!qPdOf(m,'q',k)[i],pend:!!(ui.rqcad||{})[ck],rec:H.filter(r=>r.k==='rq'&&r.p===i&&(!ex||r.sk===k)).length,ses:S.sessions.some(x=>x.qcad===c&&(x.qpart==null||+x.qpart===i)&&qRecK(x,m,k)),open:!!ui.rqreg,ex}},[RQS.cad,i,ck0,SK]);if(R.ex&&R.pd)ROD.n++;
 ok(R.pd&&!R.pend&&R.rec>=1&&R.ses,`dia ${day}: ${i+1}ª revisão registrada: parte fixada, linha "${i+1}ª revisão" no Desempenho, registro ligado ao caderno `+JSON.stringify(R));
 await ev(()=>{ui.rqreg=null;tab='qz';render()});await W(150)}
/* ---------- uma bateria pelo resolver ---------- */
const answer=()=>ev(pr=>{const z=ui.qz,o=qLoad(z.cad),q=o.qs.find(x=>x.id===z.ids[z.i]),G=qGab(q);const ks=q.t==='CE'?['C','E']:Object.keys(q.al);const k=!G||Math.random()<pr?(G||'C'):ks.filter(x=>x!==G)[0];qAns(k)},0.7);
const recs=c=>ev(c=>((S.qh||{})[c]||[]).length,c);
async function battery(cad,{fim,quit,fix,cont,day}){const r0=await recs(cad);
 await ev(c=>{tab='qz';ui.qcad=c;ui.qz=null;render()},cad);await W(150);
 /* grupos marcáveis (desde 06/12): às vezes marca 1 ou 2 assuntos e confere que a bateria só tem questões deles */
 let GK=null;if(!cont&&rnd()<0.3&&await ev(()=>document.querySelectorAll('[data-qgk]').length>1)){GK=await ev(n=>{const L=[...document.querySelectorAll('[data-qgk]')].sort(()=>Math.random()-.5).slice(0,n).map(e=>e.dataset.qgk);L.forEach(k=>{const c=document.querySelector(`[data-qgk="${CSS.escape(k)}"]`);c.click()});return L},rnd()<0.5?1:2);await W(150)}
 /* filtro de aula (desde 25/12): às vezes escolhe uma no caderno e confere que a bateria só tem questões dela */
 let AK=null;if(!cont&&!GK&&rnd()<0.4&&await ev(()=>!!document.querySelector('.sfb[data-id=qcau]'))){const ks=await ev(c=>qAus(qcM(c),qLoad(c).qs).map(a=>a.k),cad);AK=pick(ks);await x.pick('qcau',AK)}
 if(cont){await click('.qzdr [data-act=qzcont]',250)}else{await click(`[data-act=qall][data-id="${cad}"]`,250)}
 if(AK){const g=await ev(k=>{if(!ui.qz)return null;const o=qLoad(ui.qz.cad);return {n:ui.qz.ids.length,ok:ui.qz.ids.every(i=>qAuK(o.qs.find(q=>q.id===i))===k)}},AK);if(g){ok(g.ok&&g.n>0,`dia ${day}: só a aula escolhida (${AK}) `+JSON.stringify(g));SMV.au=(SMV.au||0)+1}await ev(()=>{ui.qcau=null})}
 if(GK){const g=await ev(K=>{if(!ui.qz)return null;const m=qcM(ui.qz.cad),o=qLoad(ui.qz.cad),{kOf}=qCadGrp(m,qCadF(ui.qz.cad,o.qs));return {n:ui.qz.ids.length,ok:ui.qz.ids.every(i=>K.includes(kOf(o.qs.find(q=>q.id===i))))}},GK);
  if(g){ok(g.ok&&g.n>0,`dia ${day}: Resolver os marcados (${GK.length} ${GK.length===1?'assunto':'assuntos'}): só questões deles `+JSON.stringify(g));SMV.gk=(SMV.gk||0)+1}await ev(()=>{ui.qgs=null})}
 const st=await ev(()=>ui.qz?{n:ui.qz.ids.length,i:ui.qz.i,fim:!!ui.qz.fim,sel:!!document.querySelector('.qzgm [data-act=qzfim]')}:null);if(!st)return {skip:1};
 if(!cont&&st.sel&&st.fim!==fim){await click(`.qzgm [data-act=qzfim][data-id="${fim?1:0}"]`)}
 const F=await ev(()=>!!ui.qz.fim);let ans=0;
 for(let i=st.i;i<st.n;i++){await ev(i=>{ui.qz.i=i;render()},i);if(rnd()<0.88){await answer();ans++;if(!F&&rnd()<0.08){await click('.qzd [data-act=qerrm]',80);ERV.man++}if(fix&&i===st.i&&!F){await click('.qzd [data-act=qfix]');await ev(()=>{const L=[...document.querySelectorAll('.qzd [data-act=qfixset].g')];if(L.length)L[0].click()});await W(150)}}
  if(quit&&i===st.i+1){await click('[data-act=qzx]',200);return {quit:1,F,ans}}}
 if(F){await ev(()=>{ui.qz.i=ui.qz.ids.length-1;render()});await click('.qznav [data-act=qzent]',200);if(await ev(()=>!!document.querySelector('.qzentq')))await click('[data-act=qzentok]',250)}
 else{await ev(()=>{ui.qz.i=ui.qz.ids.length-1;render()});await click('.qznav [data-act=qnext]',250)}
 const done=await ev(()=>!!(ui.qz&&ui.qz.done));await click('[data-act=qzx]',200);const r1=await recs(cad);
 return {done,F,ans,dr:r1-r0}}
/* ---------- simulado pela janela ---------- */
async function simulado(day){await ev(()=>{tab='qz';ui.qcad=null;ui.qz=null;render()});await W(150);
 if(!await click('[data-act=qsim]',250)){ok(false,`dia ${day}: sem "Banco de questões"`);return null}
 /* origem (desde 2026-12-02): às vezes só extraídas ou só criadas; o simulado montado tem de ter só essa */
 const OR=rnd()<0.4&&await ev(()=>!!document.querySelector('[data-act=qsimor]'))?pick(['x','c']):'';if(OR)await click(`[data-act=qsimor][data-id=${OR}]`);
 const ER=(SMV.k=(SMV.k||0)+1)%2===0&&await ev(()=>!!document.querySelector('[data-act=qsimer]')); /* um simulado sim, outro não */if(ER){await click('[data-act=qsimer]');SMV.er=(SMV.er||0)+1}
 /* Banco de questões (desde 2026-12-06): nas vezes sem o Só do caderno de erros (1ª e 5ª), a chave Como simulado desligada cria um caderno comum (bk) com cópias ligadas; às vezes com Tipo e um assunto desmarcado */
 const BK=!ER&&SMV.k%3!==0;let TQ='',TX=null;if(BK){await click('[data-act=qsimsw]');SMV.bk=(SMV.bk||0)+1;if(rnd()<0.5&&await ev(()=>!!document.querySelector('[data-act=qsimtq]'))){TQ=pick(['CE','ME']);await click(`[data-act=qsimtq][data-id=${TQ}]`)}
  if(await ev(()=>!!document.querySelector('[data-act=qsimavo]'))){await click('[data-act=qsimavo]');TX=await ev(()=>{const L=[...document.querySelectorAll('[data-act=qsimtx]')].filter(e=>e.dataset.id.split('|').length===2);if(L.length<2)return null;const e=L[Math.floor(Math.random()*L.length)];e.click();return e.dataset.id});await W(150);await click('[data-act=qsimavo]')}}
 if(rnd()<0.4&&await ev(()=>!!document.querySelector('[data-act=qsimavo]'))){await click('[data-act=qsimavo]');const ax=await ev(()=>{const L=[...document.querySelectorAll('[data-act=qsimax]')];const e=L[Math.floor(Math.random()*L.length)];if(!e)return null;e.click();return e.dataset.id});await W(150);SMV.ax=(SMV.ax||0)+(ax?1:0);SMV.axid=ax}else SMV.axid=null;
 const G=await ev(()=>[...document.querySelectorAll('.qsimdlg input[data-g]')].map(e=>({g:e.dataset.g,max:+(e.closest('.qsimr').querySelector('.qsimd').textContent.replace(/\D/g,''))})));
 let nn=0;for(const g of G){const n=ri(0,Math.min(4,g.max));nn+=n;if(n)await x.fill(`.qsimdlg input[data-g="${g.g}"]`,String(n))}
 if(BK&&!nn){const g=G.find(g=>g.max>0);if(g)await x.fill(`.qsimdlg input[data-g="${g.g}"]`,'1')} /* o caderno do banco sai sempre que houver questão nos filtros */
 await click(`[data-act=qsimpol][data-id=${pick(['rand','new','wrong'])}]`);await click(`[data-act=qsimord][data-id=${pick(['grp','mix'])}]`);
 const tl=!BK&&rnd()<0.5;if(tl)await x.fill('.qsimdlg [name=qstl]','1');
 const CV=await ev(()=>({L:[...document.querySelectorAll('.qsimcv')].map(e=>e.textContent),G:qSimGroups().map(g=>({g:g.g,nm:g.nm}))})); /* aviso de cobertura por disciplina (desde 2026-12-01) */
 const before=await ev(()=>qcL().filter(c=>c.sim||c.bk).length);await ev(()=>document.querySelector('[data-f=qsim]').requestSubmit());await W(350);
 const sim=await ev(n=>qcL().filter(c=>c.sim||c.bk).length>n?ui.qcad:null,before);
 if(sim){const cb=await ev(([s,CV])=>{const bad=[];CV.G.forEach(g=>{if(g.g===QAV)return;const Q=qLoad(s).qs.filter(q=>q.ss===g.g);if(!Q.length)return;const nC=new Set(Q.map(q=>qTk(qTpSp(q.tp)[0]))).size,l=CV.L.find(t=>t.startsWith(g.nm+':'));
  if(!l){bad.push(g.nm+': sem linha');return}const m=l.match(/Cobre (\d+) dos/),x=m?+m[1]:+((l.match(/Cobre os (\d+)/)||[])[1]||(/Cobre o assunto/.test(l)?1:0));if(x!==nC)bad.push(`${g.nm}: o aviso diz ${x} capítulos, o simulado tem ${nC}`)});return bad},[sim,CV]);
  cb.forEach(e=>ok(false,`dia ${day}: simulado: ${e}`));if(!cb.length){nok++;COBV.sim++}}
 if(!sim){const tot=await ev(()=>($('qsimt')||{}).textContent||'');ok(/^0 /.test(tot),`dia ${day}: simulado não montado com ${tot}`);await click('[data-act=qsimx]');return null}
 const sq=await ev(s=>qLoad(s).qs.map(q=>({src:q.src,sd:q.sd,or:qOr(q)})),sim);ok(sq.every(q=>q.src&&q.src.length===2&&q.sd),`dia ${day}: questões do simulado com origem e disciplina`);
 if(ER){const k=await ev(s=>{const E=qErr().q;return qLoad(s).qs.filter(q=>!qErrIn(E[q.src.join('|')])).length},sim);ok(!k,`dia ${day}: simulado só com as do caderno de erros`+(k?` (${k} de fora)`:''));if(!k)SMV.erok++}
 if(SMV.axid){const k=sq.filter(q=>q.src[0]===SMV.axid).length;ok(!k,`dia ${day}: simulado sem o caderno avulso desmarcado`+(k?` (${k} dele)`:''));if(!k)SMV.axok++}
 if(BK){if(SMV.axid){const k=sq.filter(q=>q.src[0]===SMV.axid).length;ok(!k,`dia ${day}: caderno do banco sem o caderno desmarcado`+(k?` (${k} dele)`:''));if(!k)SMV.axok++}const r=await ev(([s,TQ,TX])=>{const m=qcM(s),Q=qLoad(s).qs,bad=[];if(m.bk!==1||m.sim)bad.push('não é caderno do banco');if(TQ&&Q.some(q=>q.t!==TQ))bad.push('tipo fora do filtro');if(TX){const [g,c]=TX.split('|');if(Q.some(q=>(q.ss||QAV)===g&&qBkTp(q).c===c))bad.push('assunto desmarcado entrou')}if(qSimGroups({}).some(G=>G.L.some(x=>x.m.id===s)))bad.push('voltou para o banco');return bad},[sim,TQ,TX]);ok(!r.length,`dia ${day}: caderno do banco${TQ?' só '+TQ:''}${TX?' sem o assunto desmarcado':''} `+r.join(' | '));if(!r.length)SMV.bkok=(SMV.bkok||0)+1;
  const r0=await recs(sim);await click(`[data-act=qall][data-id="${sim}"]`,300);const n=await ev(()=>ui.qz?ui.qz.ids.length:0);for(let i=0;i<n;i++){await ev(i=>{ui.qz.i=i;render()},i);await answer()}await click('[data-act=qzx]',200);
  ok(await ev(()=>!ui.qz||!ui.qz.fim),`dia ${day}: caderno do banco resolve como caderno comum`);return sim}
 if(OR){const k=sq.filter(q=>q.or!==OR).length;ok(!k,`dia ${day}: simulado só com ${OR==='x'?'extraídas':'criadas'}`+(k?` (${k} da outra origem)`:''));if(!k)COBV.or=(COBV.or||0)+1}
 /* fazer: às vezes o tempo acaba */
 const r0=await recs(sim);await click(`[data-act=qall][data-id="${sim}"]`,300);
 ok(await ev(()=>!!(ui.qz&&ui.qz.fim)),`dia ${day}: simulado começa em "no fim" (ou na escolha lembrada)`);
 if(tl&&rnd()<0.5){await answer();await adv(70000);await W(1800);ok(await ev(()=>!!(ui.qz&&ui.qz.done&&ui.qz.sub)),`dia ${day}: tempo esgotado entrega o simulado`)}
 else{const n=await ev(()=>ui.qz.ids.length);for(let i=0;i<n;i++){await ev(i=>{ui.qz.i=i;render()},i);await answer()}await ev(()=>{ui.qz.i=ui.qz.ids.length-1;render()});await click('.qznav [data-act=qzent]',200);if(await ev(()=>!!document.querySelector('.qzentq')))await click('[data-act=qzentok]',250)}
 const rs=await ev(()=>({res:!!document.querySelector('.qzd .qzres'),by:document.querySelectorAll('.qsrr').length}));ok(rs.res&&rs.by>=1,`dia ${day}: resultado do simulado com "Por disciplina" `+JSON.stringify(rs));
 await click('[data-act=qzx]',200);ok((await recs(sim))===r0+1,`dia ${day}: uma linha nova no Desempenho do simulado`);
 return sim}
/* ---------- caderno de erros (desde 2026-11-27) ----------
   todo dia: o conteúdo é o conjunto das marcadas (guardada ou automática); automática só com 2+ erros e menos de 2 acertos seguidos;
   fora do caderno só com menos de 2 erros, ou porque saiu (regra rígida: o próximo erro a traz de volta); fora das Estatísticas;
   uma linha em cada disciplina (sem lixeira; desde 2026-12-06), com o número das questões dos cadernos dela; a bateria aberta por uma disciplina só tem as dela */
const ERV={man:0,auto:0,out:0,back:0,n:0};const SMV={er:0,ax:0,erok:0,axok:0}; /* simulado: Só do caderno de erros e cadernos avulsos desmarcados (desde 2026-12-06) */let errPrev={};
async function errDay(day){await ev(()=>{tab='qz';ui.qcad=null;ui.qz=null;render()});await W(150);
 const r=await ev(prev=>{const E=qErr(),m=qErrM(),bad=[],K=Object.keys(E.q).filter(k=>qErrIn(E.q[k]));const o=m&&qLoad(m.id),have=new Set((o?o.qs:[]).map(q=>q.src.join('|')));
  K.forEach(k=>{const [c]=k.split('|');if(qcM(c)&&qLoad(c)&&!have.has(k))bad.push('marcada fora do caderno: '+k)});have.forEach(k=>{if(!qErrIn(E.q[k]))bad.push('no caderno sem marca: '+k)});
  Object.entries(E.q).forEach(([k,x])=>{if(x.a&&(x.e||0)<E.n)bad.push('automática com '+x.e+' erros');if(x.a&&(x.h||0)>=E.k)bad.push('automática com '+x.h+' acertos seguidos');if(!x.a&&!x.m&&!x.o&&(x.e||0)>=E.n)bad.push('não entrou com '+x.e+' erros: '+k)});
  const G=qSubs().map(z=>z.id).concat(qcL().some(c=>qIsAv(c)&&!c.sim&&!c.err)?[QAV]:[]),Q=o?o.qs:[];let soma=0;G.forEach(g=>{const e=document.querySelector(`[data-act=qerrgo][data-id="${g}"]`);if(!e){bad.push('sem a linha de erros em '+g);return}const r=e.closest('.qzr'),n=Q.filter(q=>qErrGr(q)===g).length;soma+=n;const t=r.innerText.replace(/\s+/g,' ');if(r.querySelector('[data-act=qdel]')||r!==r.parentNode.firstElementChild)bad.push('linha de erros fora do topo ou com lixeira em '+g);if(!(n?t.includes(n+(n===1?' questão':' questões')):/nenhuma questão/.test(t)))bad.push(`linha de ${g}: ${t} (esperado ${n})`)});if(soma!==Q.length)bad.push(`as linhas somam ${soma} de ${Q.length}`);
  const st={auto:0,out:0,back:0};Object.entries(E.q).forEach(([k,x])=>{const p=prev[k]||{};if(x.a&&!p.a){st.auto++;if(p.o)st.back++}if(p.a&&!x.a&&x.o)st.out++});
  return {bad,n:m?m.n:0,st,snap:JSON.parse(JSON.stringify(E.q))}},errPrev);
 errPrev=r.snap;ERV.auto+=r.st.auto;ERV.out+=r.st.out;ERV.back+=r.st.back;ERV.n=r.n;
 ok(!r.bad.length,`dia ${day}: caderno de erros com ${r.n} questões `+r.bad.slice(0,3).join(' | '));
 if(r.n&&rnd()<0.5){const em=await ev(()=>{const m=qErrM(),gs=[...new Set(qLoad(m.id).qs.map(q=>qErrGr(q)))];ui.qerg=gs[Math.floor(Math.random()*gs.length)];return m.id});ERV.grp=(ERV.grp||0)+1;
  const b0=await ev(()=>{const L=qCadQs(qErrM().id);return {g:ui.qerg,ok:L.every(q=>qErrGr(q)===ui.qerg)}});ok(b0.ok,`dia ${day}: caderno de erros visto por ${b0.g} só com as dele`);const b2=await battery(em,{fim:rnd()<0.3});if(!b2.skip)ok(b2.done,`dia ${day}: bateria no caderno de erros termina `+JSON.stringify(b2))}}
/* ---------- conferências do dia ---------- */
async function check(day){const R=await ev(()=>{const out=[],td=today();qcL().forEach(m=>{const o=qLoad(m.id);if(!o){out.push('sem conteúdo: '+m.nome);return}const A=(S.qa||{})[m.id]||{},ids=new Set(o.qs.map(q=>q.id));
  Object.entries(A).forEach(([qid,L])=>{if(!ids.has(qid)&&!m.err)out.push(`${m.nome}: resposta de questão que não existe`);if(L.length>5)out.push(`${m.nome}: mais de 5 respostas guardadas`);L.forEach(e=>{if(!e.d||e.d>td)out.push(`${m.nome}: resposta com data ${e.d}`);if(typeof e.ok!=='boolean')out.push(`${m.nome}: resposta sem certo/errado`)})});
  const z=qSum(m.id);if(z.a>z.n||z.ok>z.a)out.push(`${m.nome}: soma ${JSON.stringify(z)}`);
  ((S.qh||{})[m.id]||[]).forEach(r=>{if(!(r.a>=1&&r.ok<=r.a&&r.a<=r.n))out.push(`${m.nome}: linha do desempenho ${JSON.stringify(r)}`)});
  if(m.sim||m.err||m.bk)o.qs.forEach(q=>{const L=(A[q.id]||[]);if(!L.length)return;const e=L[L.length-1],LO=(((S.qa||{})[q.src[0]]||{})[q.src[1]]||[]);if(qcM(q.src[0])&&!LO.some(x=>(m.err?x.er:x.sim)&&x.d===e.d&&x.r===e.r)&&LO.length<5)out.push(`${m.nome}: resposta não chegou à origem`)})});
  Object.keys(S.qzp||{}).forEach(k=>{if(!qcM(k.split('|')[0]))out.push('rascunho de caderno que não existe: '+k)});
  /* Estatísticas: cada resposta dos avulsos e simulados conta uma vez (a cópia na origem, marcada sim, não conta); o caderno de erros conta pela origem (marcada er) */
  let esp=0;qcL().filter(m=>qIsAv(m)&&!m.err).forEach(m=>{const o=qLoad(m.id),A=(S.qa||{})[m.id]||{};(o?o.qs:[]).forEach(q=>{const s=(q.ss&&S.subjects.find(x=>x.id===q.ss&&!x.of&&!gone(x)))||qAvSubj(q.dis);if(!s)return;(A[q.id]||[]).forEach(e=>{if(e.ok!=null&&!e.sim)esp++})})});
  const got=qAvRes('0000-00-00',td).reduce((a,z)=>a+z.t,0);if(got!==esp)out.push(`Estatísticas dos avulsos: ${got} contadas, esperado ${esp}`);
  return out});
 R.forEach(m=>ok(false,`dia ${day}: ${m}`));if(!R.length)nok++;
 /* telas */
 await ev(()=>{tab='qz';ui.qcad=null;ui.qz=null;render()});await W(200);ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),`dia ${day}: aba Questões sem rolagem para o lado`);
 for(const c of await ev(()=>qcL().map(c=>c.id))){await ev(c=>{ui.qcad=c;render()},c);await W(80);const v=await ev(c=>({h:document.documentElement.scrollWidth<=innerWidth,rows:document.querySelectorAll('.qzhr').length,more:!!document.querySelector('.qzhs [data-act]')}),c);if(!v.h)ok(false,`dia ${day}: caderno com rolagem para o lado`);if(v.rows>6&&!v.more)ok(false,`dia ${day}: Desempenho com ${v.rows} linhas sem "Mostrar mais"`)}
 await ev(()=>{tab='st';render()});await W(200);ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),`dia ${day}: Estatísticas sem rolagem para o lado`);
 if(errs.length){ok(false,`dia ${day}: erros de script `+errs.slice(0,2).join(' | '));errs.length=0}}
/* ---------- excluir questão (desde 2026-11-29) ---------- */
const DLV={del:0,tw:0,undo:0,rq:0};
async function delOne(cad,{tw,undo,tag}){const qn=await ev(c=>(qLoad(c)||{qs:[]}).qs.length,cad);if(qn<3)return;
 const i=ri(0,qn-1);await ev(([c,i])=>{ui.qed=null;ui.qdx=null;tab='qz';ui.qcad=c;const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i,res:{},fix:false,fim:false});ui.qz.fim=false;render()},[cad,i]);await W(150);
 await ev(()=>{const z=ui.qz,o=qLoad(z.cad),q=o.qs.find(x=>x.id===z.ids[z.i]);qAns(q.t==='CE'?'C':Object.keys(q.al)[0])});await W(120);
 await click('[data-act=qfix]',120);if(!await click('[data-act=qeqgo]',200)){ok(false,`${tag}: sem Editar a questão`);await ev(()=>{ui.qz=null;render()});return}
 const B=await ev(c=>{const z=ui.qz,o=qLoad(c),q=o.qs.find(x=>x.id===z.ids[z.i]),T=qTwins(c,[q]);return {qid:q.id,n:o.qs.length,tw:T.map(t=>({c:t.c.id,n:qLoad(t.c.id).qs.length,k:t.ids.length})),tws:JSON.stringify(T.map(t=>t.ids)),sims:qcL().filter(m=>m.sim).map(m=>({id:m.id,k:qLoad(m.id).qs.filter(x=>x.src&&x.src[0]===c&&x.src[1]===q.id).length})),a:((S.qa||{})[c]||{})[q.id]?1:0}},cad);
 const box=tw&&B.tw.length&&await ev(()=>{const e=document.querySelector('[data-qtw]');if(!e)return false;e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}));return true});
 if(tw&&B.tw.length&&!box)ok(false,`${tag}: sem a caixa "Excluir lá também" com a questão em ${B.tw.length} caderno(s)`);
 if(!await click('[data-act=qqdel]',300)){ok(false,`${tag}: sem Excluir questão`);await ev(()=>{ui.qeq=null;ui.qz=null;render()});return}
 const A=await ev(([c,B,box])=>{const o=qLoad(c),bad=[];if(o.qs.length!==B.n-1)bad.push('o caderno não perdeu 1');if(o.qs.some(x=>x.id===B.qid))bad.push('a questão continua');if(((S.qa||{})[c]||{})[B.qid])bad.push('a resposta continua');
  const E=qErr();if(E.q[c+'|'+B.qid])bad.push('marca no caderno de erros');const em=qErrM();if(em&&(qLoad(em.id)||{qs:[]}).qs.some(x=>x.src&&x.src[0]===c&&x.src[1]===B.qid))bad.push('continua no caderno de erros');
  qcL().filter(m=>m.sim||m.bk).forEach(m=>{if(qLoad(m.id).qs.some(x=>x.src&&x.src[0]===c&&x.src[1]===B.qid))bad.push('continua no '+(m.sim?'simulado':'caderno do banco'))});
  B.tw.forEach(t=>{const n=(qLoad(t.c)||{qs:[]}).qs.length;if(box&&n!==t.n-t.k&&qcM(t.c))bad.push('a cópia continua');if(!box&&n!==t.n)bad.push('a cópia saiu sem a caixa')});
  if(ui.qz&&ui.qz.ids.includes(B.qid))bad.push('continua na bateria');return bad},[cad,B,!!box]);
 ok(!A.length,`${tag}: excluir questão${box?' (e lá também)':''} `+A.join(' | '));DLV.del++;if(box)DLV.tw++;
 if(undo){await ev(()=>doUndo());await W(250);
  const U=await ev(([c,B])=>{const o=qLoad(c),bad=[];if(!o||o.qs.length!==B.n)bad.push('o caderno não voltou');if(!o||!o.qs.some(x=>x.id===B.qid))bad.push('a questão não voltou');if(B.a&&!((S.qa||{})[c]||{})[B.qid])bad.push('a resposta não voltou');
   B.tw.forEach(t=>{if((qLoad(t.c)||{qs:[]}).qs.length!==t.n)bad.push('a cópia não voltou')});B.sims.forEach(sm=>{if(sm.k&&qcM(sm.id)&&qLoad(sm.id).qs.filter(x=>x.src&&x.src[1]===B.qid).length!==sm.k)bad.push('o simulado não voltou')});return bad},[cad,B]);
  ok(!U.length,`${tag}: Desfazer volta tudo `+U.join(' | '));DLV.undo++}
 await ev(()=>{ui.qeq=null;ui.qz=null;tab='qz';ui.qcad=null;render()});await W(150)}
async function delDay(day){const tw=day===4||rnd()<0.5,c=tw?pick([AV,AV2]):pick([C.cads[1],C.cads[2],AV,AV2]);await delOne(c,{tw,undo:rnd()<0.5,tag:`dia ${day}`})} /* no dia 4, sempre no avulso colado duas vezes, com a caixa */
/* caderno ligado à revisão: exclui e desfaz; as partes voltam iguais */
async function delRq(day){const pd0=await ev(c=>JSON.stringify(qcM(c).pd||{}),RQS.cad);await delOne(RQS.cad,{tw:false,undo:true,tag:`dia ${day} (caderno da revisão)`});
 const pd1=await ev(c=>JSON.stringify(qcM(c).pd||{}),RQS.cad);ok(pd0===pd1,`dia ${day}: Desfazer volta as partes da revisão iguais`);DLV.rq++}
/* ---------- cobertura e destaque (desde 2026-12-01) ----------
   Todo dia, no caderno "Sim capítulos" (4 capítulos, 7 assuntos, respostas acumulando pelas baterias de cobDay):
   - Quantas entram (número sorteado): as que entram cobrem min(n, 4) capítulos e, em cada capítulo, alternam os assuntos; a linha de cobertura diz o mesmo;
     o "pelo menos N" para todos os assuntos é o menor N (com N−1 não cobre);
   - Quantas resolver agora (número sorteado): o Resolver pega as mesmas que o aviso conta (qnPick), e o aviso diz a contagem delas;
   - destaque: a questão aberta mostra o trecho em .qzdq e nenhum "[[" na tela; a lista do caderno sem colchetes. */
async function cobDay(day){
 const n=ri(1,24),R=await ev(([c,n])=>{const m=qcM(c),o=qLoad(c),bad=[],cap=q=>qTpSp(q.tp)[0],ass=q=>q.tp;m.dv={q:{t:n,k:'eq'}};delete m.pd;save();
  const IN=new Set(qPartsOf(c,'q').flat()),Q=o.qs.filter(q=>IN.has(q.id)),C=new Set(o.qs.map(cap)),A=new Set(o.qs.map(ass)),cQ=new Set(Q.map(cap));
  if(Q.length!==n)bad.push(`entram ${Q.length}, pedido ${n}`);if(cQ.size!==Math.min(n,C.size))bad.push(`cobre ${cQ.size} capítulos com ${n}`);
  C.forEach(k=>{const all=o.qs.filter(q=>cap(q)===k),got=Q.filter(q=>cap(q)===k),nA=new Set(all.map(ass)).size;if(new Set(got.map(ass)).size!==Math.min(got.length,nA))bad.push(`${k}: ${got.length} sem alternar os assuntos`)});
  const t=(qCovHtml(c,'q').match(/>([^<]*)</)||[])[1]||'';
  if(cQ.size<C.size){if(!t.startsWith(`Cobre ${cQ.size} dos ${C.size} assuntos.`))bad.push('aviso: '+t)}
  else{const nA=new Set(Q.map(ass)).size;if(nA<A.size){if(!t.startsWith(`Cobre os ${C.size} assuntos e ${nA} dos ${A.size} subassuntos.`))bad.push('aviso: '+t);const k=+((t.match(/pelo menos (\d+)/)||[])[1]||0),cov=j=>new Set([...qBal(o.qs,j,c+'q')].map(id=>ass(o.qs.find(q=>q.id===id)))).size;if(!k||cov(k)<A.size||cov(k-1)>=A.size)bad.push(`"pelo menos ${k}" não é o menor`)}else if(t!==`Cobre os ${C.size} assuntos e os ${A.size} subassuntos.`)bad.push('aviso: '+t)}
  return bad},[CAP,n]);
 R.forEach(e=>ok(false,`dia ${day}: Quantas entram ${n}: ${e}`));if(!R.length){nok++;COBV.dv++}
 /* Quantas resolver agora + uma bateria curta no caderno (as respostas mudam a prioridade do sorteio) */
 const v=ri(1,23),A2=await ev(([c,v])=>{const o=qLoad(c),ids=o.qs.map(q=>q.id),k=c+'|cad';qnNum(k,ids.length,0,0,'cad',ids);const pk=qnPick(c,ids,v),line=qnCov({k,kd:'cad',v}),t=(line.match(/>([^<]*)</)||[])[1]||'';
  const want=qCovLine(pk.map(id=>o.qs.find(q=>q.id===id)),o.qs,' do caderno').t;S.qnow=S.qnow||{};S.qnow[k]=v;ui.qz=null;qzOpen({cad:c,ids,i:0,res:{},fix:false});const z=ui.qz,same=!!z&&z.ids.length===v&&pk.every(id=>z.ids.includes(id));return {t,want,same}},[CAP,v]);
 ok(A2.t===A2.want&&A2.same,`dia ${day}: Quantas resolver agora ${v}: o aviso e o Resolver pegam as mesmas `+JSON.stringify(A2));if(A2.t===A2.want&&A2.same)COBV.agora++;
 const H=await ev(()=>{const d=document.querySelector('.qzd');return {u:!!d.querySelector('.qzen .qzdq'),br:d.innerText.includes('[[')}});ok(H.u&&!H.br,`dia ${day}: questão com destaque, sem colchetes na tela `+JSON.stringify(H));if(H.u&&!H.br)COBV.hl++;
 const na=ri(2,5);for(let i=0;i<na;i++){await answer();await W(60);await ev(()=>{const z=ui.qz;if(z&&z.i<z.ids.length-1){z.i++;render()}})}
 await ev(c=>{ui.qz=null;delete (S.qnow||{})[c+'|cad'];delete (S.qzp||{})[c+'|cad'];tab='qz';ui.qcad=c;render()},CAP);await W(150);
 ok(await ev(()=>{const t=document.querySelector('.qzcad')?.textContent||'';return !t.includes('[[')}),`dia ${day}: caderno "Sim capítulos" sem colchetes na tela`);
 await ev(()=>{ui.qcad=null;render()})}
/* ---------- os dias ---------- */
/* Corrigir também em… e gabarito nas cópias: a cada 6 dias (dia 3 com a caixa marcada, dia 9 desmarcada, …), uma questão do avulso colado duas vezes */
const EDV={ed:0,un:0,gb:0};
async function edDay(day){const cad=pick([AV,AV2]);
 const i=await ev(c=>{const o=qLoad(c);if(!o)return -1;const L=o.qs.map((q,i)=>qEqTw(c,q).length?i:-1).filter(i=>i>=0);return L.length?L[Math.floor(Math.random()*L.length)]:-1},cad);if(i<0)return;
 const open=async()=>{await ev(([c,i])=>{ui.qed=null;ui.qdx=null;ui.qeq=null;tab='qz';ui.qcad=c;const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i,res:{},fix:false,fim:false});ui.qz.fim=false;render()},[cad,i]);await W(150);
  await ev(()=>{const z=ui.qz,o=qLoad(z.cad),q=o.qs.find(x=>x.id===z.ids[z.i]);qAns(q.t==='CE'?'C':Object.keys(q.al)[0])});await W(120);await click('[data-act=qfix]',120)};
 await open();if(!await click('[data-act=qeqgo]',200)){ok(false,`dia ${day}: sem Editar a questão`);return}
 const un=day%12===9,B=await ev(c=>{const z=ui.qz,o=qLoad(c),q=o.qs.find(x=>x.id===z.ids[z.i]),T=qEqTw(c,q);return {qid:q.id,en:q.en,T:T.map(t=>({c:t.c.id,ids:t.ids,en:t.ids.map(id=>qLoad(t.c.id).qs.find(x=>x.id===id).en)}))}},cad);
 const box=await ev(u=>{const e=document.querySelector('#modal [data-qtwe]');if(!e)return null;const on=e.checked;if(u)e.click();return on},un);
 if(box!==true){ok(false,`dia ${day}: sem "Corrigir também em…" marcado com a questão em ${B.T.length} caderno(s)`);await ev(()=>{ui.qeq=null;ui.qz=null;render()});return}
 const nt=B.en+' (corrigida no dia '+day+')';await ev(t=>{const f=document.querySelector('form[data-f=qeq]');f.querySelector('[name=qen]').value=t;f.requestSubmit()},nt);await W(200);
 const A=await ev(([c,B,nt,un])=>{const bad=[],q=qLoad(c).qs.find(x=>x.id===B.qid);if(!q||q.en!==nt)bad.push('não salvou aqui');
  B.T.forEach(t=>t.ids.forEach((id,k)=>{const x=(qLoad(t.c)||{qs:[]}).qs.find(y=>y.id===id);if(!x)return;if(!un&&x.en!==nt)bad.push('a cópia não foi corrigida');if(un&&x.en!==t.en[k])bad.push('a cópia mudou com a caixa desmarcada')}));
  if(q&&qEqTw(c,q).length!==B.T.length)bad.push('a ligação se perdeu');return bad},[cad,B,nt,un]);
 ok(!A.length,`dia ${day}: editar questão${un?' (só aqui)':' (corrigir também lá)'} `+A.join(' | '));EDV.ed++;if(un)EDV.un++;
 /* gabarito pela bandeira: vale nas cópias */
 await open();const k=await ev(()=>{const z=ui.qz,q=qLoad(z.cad).qs.find(x=>x.id===z.ids[z.i]),g=qGab(q);return q.t==='CE'?(g==='C'?'E':'C'):Object.keys(q.al).find(x=>x!==g)});
 if(!await click(`[data-act=qfixset][data-id="${k}"]`,200)){ok(false,`dia ${day}: sem o botão do gabarito ${k}`);return}
 const G=await ev(([c,B,k])=>{const bad=[],q=qLoad(c).qs.find(x=>x.id===B.qid);if(qGab(q)!==k)bad.push('não corrigiu aqui');B.T.forEach(t=>t.ids.forEach(id=>{const x=(qLoad(t.c)||{qs:[]}).qs.find(y=>y.id===id);if(x&&(x.al?k in x.al:true)&&qGab(x)!==k)bad.push('a cópia ficou com o gabarito antigo')}));ui.qz=null;render();return bad},[cad,B,k]);
 ok(!G.length,`dia ${day}: gabarito corrigido aqui e nas cópias `+G.join(' | '));EDV.gb++}
/* Ver questões (desde 2026-12-02): a cada 6 dias (dia 5, 11, …), num caderno com respostas, pelo Editar caderno: filtro de origem às vezes, Copiar as marcadas,
   e o Gabarito pelo Editar questão aberto da lista (a última resposta é recalculada; a lista continua aberta) */
const VQV={cp:0,gb:0};
async function verDay(day){const cad=pick(C.cads);
 await ev(c=>{ui.qz=null;ui.qeq=null;ui.qdx=null;tab='qz';ui.qcad=c;const m=qcM(c);ui.qed={id:c,nome:m.nome,ses:m.ses||''};render()},cad);await W(150);
 if(!await click('#modal [data-act=qdxgo]',200)){ok(false,`dia ${day}: sem "Ver questões" no Editar caderno`);await ev(()=>{ui.qed=null;render()});return}
 const OR=rnd()<0.5&&await ev(()=>!!document.querySelector('[data-act=qdxor]'))?pick(['x','c']):'';if(OR)await click(`[data-act=qdxor][data-id=${OR}]`,120);
 const V=await ev(([c,OR])=>{const o=qLoad(c),L=[...document.querySelectorAll('#modal [data-qdx]')].map(e=>e.dataset.qdx);return {L,bad:L.filter(id=>OR&&qOr(o.qs.find(q=>q.id===id))!==OR).length}},[cad,OR]);
 ok(V.L.length&&!V.bad,`dia ${day}: Ver questões${OR?' em '+(OR==='x'?'Extraídas':'Criadas'):''} mostra só essas`+(V.bad?` (${V.bad} de fora)`:''));
 /* Copiar as marcadas */
 const k=Math.min(V.L.length,ri(1,3));await ev(k=>{window.__cp=null;navigator.clipboard.writeText=t=>{window.__cp=t;return Promise.resolve()};[...document.querySelectorAll('#modal [data-qdx]')].slice(0,k).forEach(e=>e.click())},k);await W(100);await click('[data-act=qdxcp]',200);
 const cp=await ev(k=>{const L=JSON.parse(window.__cp||'[]');return L.length===k&&L.map(q=>q.numero).join()===Array.from({length:k},(_,i)=>i+1).join()},k);ok(cp,`dia ${day}: Copiar leva as ${k} marcadas, numeradas de 1`);if(cp)VQV.cp++;
 /* Gabarito pelo Editar questão, numa questão respondida que aparece na lista */
 const qi=await ev(c=>{const A=(S.qa||{})[c]||{},L=[...document.querySelectorAll('#modal [data-act=qdxed]')].map(e=>e.dataset.id);return L.findIndex(id=>{const a=A[id];return a&&a.length&&a[a.length-1].r!=null})},cad);
 if(qi<0){await ev(()=>{ui.qdx=null;ui.qed=null;render()});return}
 await ev(i=>document.querySelectorAll('#modal [data-act=qdxed]')[i].click(),qi);await W(200);
 const G0=await ev(()=>{const st=ui.qeq,q=qLoad(st.cad).qs.find(x=>x.id===st.id),g=qGab(q),O=[...document.querySelectorAll('.qgab input')].map(e=>e.value),nk=O.find(v=>v!==g);return {id:st.id,g,nk,on:(document.querySelector('.qgab label.on input')||{}).value}});
 if(!G0.nk||G0.on!==G0.g){ok(false,`dia ${day}: Gabarito no Editar questão não mostra o atual `+JSON.stringify(G0));await ev(()=>{ui.qeq=ui.qdx=ui.qed=null;render()});return}
 await ev(k=>{document.querySelector(`.qgab input[value="${k}"]`).click();document.querySelector('form[data-f=qeq]').requestSubmit()},G0.nk);await W(200);
 const G=await ev(([c,G0])=>{const bad=[],q=qLoad(c).qs.find(x=>x.id===G0.id),A=S.qa[c][G0.id],L=A[A.length-1];if(qGab(q)!==G0.nk)bad.push('o gabarito não mudou');if(L.ok!==(L.r===G0.nk))bad.push('a última resposta não foi recalculada');if(!ui.qdx||ui.qeq)bad.push('não voltou à lista');
  qEqTw(c,q).forEach(t=>t.ids.forEach(id=>{const x=(qLoad(t.c.id)||{qs:[]}).qs.find(y=>y.id===id);if(x&&(x.al?G0.nk in x.al:true)&&qGab(x)!==G0.nk)bad.push('a cópia ficou com o gabarito antigo')}));return bad},[cad,G0]);
 ok(!G.length,`dia ${day}: Gabarito pelo Ver questões `+G.join(' | '));if(!G.length)VQV.gb++;
 await ev(()=>{ui.qdx=null;ui.qed=null;ui.qedBack=null;render()})}
let pend=null;
for(let day=1;day<=ND_;day++){
 if(pend){const cont=rnd()<0.6,r=await battery(pend,{fim:true,cont,day});if(cont)ok(r.done&&r.dr===1,`dia ${day}: Continuar a bateria "no fim" e entregar registra uma linha `+JSON.stringify(r));else ok(await ev(c=>!(S.qzp||{})[c+'|cad'],pend),`dia ${day}: começar outra bateria descarta a não entregue`);pend=null}
 const nb=ri(2,3);for(let k=0;k<nb;k++){const cad=pick(cads),fim=rnd()<0.5,quit=fim&&rnd()<0.3,fix=!fim&&rnd()<0.25;if(cad===pend)pend=null;const r=await battery(cad,{fim,quit,fix,day});
  if(r.quit){const d=await ev(c=>!!(S.qzp||{})[c+'|cad'],cad);if(r.F&&r.ans)ok(d,`dia ${day}: sair no meio do "no fim" guarda o rascunho`);if(d)pend=cad}
  else if(!r.skip){const ag=r.ans>0;ok(r.done&&(ag?r.dr<=1:r.dr===0),`dia ${day}: bateria ${fim?'no fim':'a cada questão'} termina com no máximo uma linha no Desempenho `+JSON.stringify(r))}}
 await rqDay(day);
 if(day%3===0)await simulado(day);
 await errDay(day);
 if(day%4===0)await delDay(day);
 if(day%5===0)await delRq(day);
 if(day%6===3)await edDay(day);
 if(day%6===5)await verDay(day);
 await cobDay(day);
 await check(day);
 console.log(`dia ${day}: ok ${nok}, falhas ${bad}`);
 await adv(86400000);await ev(()=>render());await W(200)}
/* IMPUI=1 (check final): no fim, backup e volta; cadernos, respostas, caderno de erros, simulados e Desempenho voltam iguais */
if(process.env.IMPUI){
 const snap=()=>ev(()=>JSON.stringify({qc:S.qc,qa:S.qa||{},qh:S.qh||{},qs:Object.fromEntries(qcL().map(m=>[m.id,(qLoad(m.id)||{qs:[]}).qs]))}));
 const s0=await snap();
 const bk=await ev(()=>new Promise(res=>{const U=URL.createObjectURL;URL.createObjectURL=bl=>{bl.text().then(res);URL.createObjectURL=U;return U(bl)};const A=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){HTMLAnchorElement.prototype.click=A};bkOut()}));
 const bpath=(await import('path')).resolve('saida/simqz-backup.json');fs.writeFileSync(bpath,bk);
 await ev(()=>{qcL().forEach(m=>{localStorage.removeItem('ciclo-q-'+m.id);delete QC[m.id]});S.qc=[];S.qa={};S.qh={};save();render()});
 const [fc]=await Promise.all([p.waitForFileChooser(),ev(()=>bkIn())]);await fc.accept([bpath]);await W(1200);
 const s1=await snap(),A=JSON.parse(s0),B=JSON.parse(s1),dif=[];
 ['qc','qa','qh'].forEach(k=>{if(JSON.stringify(A[k])!==JSON.stringify(B[k]))dif.push(k)});Object.keys(A.qs).forEach(id=>{if(JSON.stringify(A.qs[id])!==JSON.stringify(B.qs[id]))dif.push('caderno '+id)});
 ok(!dif.length,'backup e volta: cadernos, respostas, caderno de erros, simulados e Desempenho voltam iguais '+dif.slice(0,5).join(', '));
 console.log('importação pela tela vista: '+JSON.stringify(UIV));if(!UIV.imp||!UIV.add){bad++;console.log('FALHA a simulação não passou pela importação pela tela '+JSON.stringify(UIV))}
}
{const r=await ev(()=>{let n=0;const bad=[];qcL().filter(c=>qCpM(c)).forEach(c=>(qLoad(c.id)||{qs:[]}).qs.forEach(q=>{const o=q.src&&qLoad(q.src[0]),x=o&&o.qs.find(y=>y.id===q.src[1]);if(!x)return;n++;if((x.au||'')!==(q.au||''))bad.push(c.nome)}));return {n,bad}});ok(!r.bad.length,`aula igual nas ${r.n} cópias e na origem `+[...new Set(r.bad)].join(', '));
 console.log('filtro de aula visto: '+(SMV.au||0));if(!SMV.au){bad++;console.log('FALHA a simulação não passou pelo filtro de aula')}}
const fin=await ev(()=>({cad:qcL().length,sim:qcL().filter(c=>c.sim).length,resp:Object.values(S.qa||{}).reduce((a,o)=>a+Object.values(o).reduce((b,L)=>b+L.length,0),0),linhas:Object.values(S.qh||{}).reduce((a,L)=>a+L.length,0)}));
console.log('fim: '+JSON.stringify(fin));console.log('revisão por questões vista: '+JSON.stringify(RQV));console.log('rodada vista: '+JSON.stringify(ROD));console.log('caderno de erros visto: '+JSON.stringify(ERV));console.log('simulado com erros e cadernos avulsos: '+JSON.stringify({er:SMV.er,erok:SMV.erok,ax:SMV.ax,axok:SMV.axok,bk:SMV.bk||0,bkok:SMV.bkok||0}));console.log('excluir questão visto: '+JSON.stringify(DLV));console.log('corrigir nas cópias visto: '+JSON.stringify(EDV));console.log('cobertura e destaque vistos: '+JSON.stringify(COBV));console.log('Ver questões visto: '+JSON.stringify(VQV));console.log('grupos marcados vistos: '+(SMV.gk||0));ok(ND_<6||SMV.gk>0,'alguma bateria com grupos marcados');if(ND_>=6&&(COBV.dv<ND_||COBV.agora<ND_||COBV.hl<ND_||!COBV.sim)){bad++;console.log('FALHA a simulação não passou pela cobertura e destaque '+JSON.stringify(COBV))}if(ND_>=10&&(!EDV.ed||!EDV.un||!EDV.gb)){bad++;console.log('FALHA a simulação não passou por corrigir nas cópias '+JSON.stringify(EDV))}if(ND_>=10&&(!DLV.del||!DLV.tw||!DLV.undo||!DLV.rq)){bad++;console.log('FALHA a simulação não passou por excluir, desfazer e o caderno da revisão '+JSON.stringify(DLV))}if(!ERV.auto||!ERV.out||!ERV.man){bad++;console.log('FALHA a simulação não passou por entrada automática, saída e marcador '+JSON.stringify(ERV))}if(!RQV.late||!RQV.ag){bad++;console.log('FALHA a simulação não passou por revisões "agora" e "atrasada" '+JSON.stringify(RQV))}console.log(bad?`FALHA ${bad} conferências falharam`:`OK    ${nok} conferências`);
await p.screenshot({path:'saida/simqz-'+w+'.png',fullPage:true});await b.close();process.exit(bad?1:0);
