/* Campo "aula" das questões (opcional; q.au): importar com e sem ele (texto, número, vazio), nome guardado inteiro, Copiar JSON e colar de novo, backup e restaurar,
   cópias (caderno de erros, simulado, Banco, outro plano), Acrescentar que só preenche a aula que falta (não troca, não mexe nas respostas, chega às cópias);
   filtro no caderno, no Ver questões e no caderno de erros: nome curto (o completo na lista e no mouse, no computador), ordem numérica, "Sem aula", com a origem,
   os assuntos marcados e Só as erradas, vazio com aviso, some ao sair; não aparece com uma aula só, no simulado nem com disciplinas misturadas;
   na questão, só depois de responder (e, no fim, só depois de entregar); a lista e os grupos não mostram a aula.
   Uso: node lint/qzaula.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390),D=w>860;let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m+(JSON.stringify(a)===JSON.stringify(b)?'':' '+JSON.stringify(a)+' x '+JSON.stringify(b)));
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;for(const k of ['qc','qa','qerr','qh','qzp'])delete S0[k];
const A2='Aula 02 - Classes Gramaticais (Bloco 2)',A4='Aula 04 - Classes Gramaticais (Bloco 4)',A10='Aula 10 - Verbo (Bloco 10)';
const mkQ=(n,au,pre='Item')=>Array.from({length:n},(_,i)=>({numero:i+1,disciplina:'X',topico:['Artigo - Definição','Verbo - Locução'][i%2],...(au(i)===undefined?{}:{aula:au(i)}),tipo:'CE',nivel:'médio',enunciado:`${pre} de número ${i+1}.`,gabarito:'C',origem:i%4<2?'extraida':'criada'}));
const L=mkQ(12,i=>[A10,A2,A4][i%3]),noAu=L=>L.map(({aula,...q})=>q);
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900}),x=mk(p),ev=(f,...a)=>x.ev(f,...a);
const cad=(J,nome,av)=>ev((j,nome,av)=>{const P=qPrev({txt:j}),id=uid();qcL().push({id,subj:av?QAV:current().id,nome,n:0,ce:0,me:0,d:today()});qSave(id,{qs:P.qs});save();return id},JSON.stringify(J),nome,!!av);
const abre=async id=>{await ev(id=>{ui.qz=ui.qdx=ui.qed=ui.qimp=ui.dd=ui.qcad=null;tab='qz';render();const e=document.createElement('button');e.dataset.act='qopen';e.dataset.id=id;document.body.appendChild(e);e.click();e.remove()},id);await W(250)};
const lst=c=>ev(c=>qCadQs(c).map(q=>q.au||''),c);
/* importar */
const P=await ev(j=>qPrev({txt:j}).qs.map(q=>'au' in q?q.au:null),JSON.stringify(mkQ(5,i=>['  '+A4+' ',7,'',null,undefined][i])));eq(P,[A4,'7',null,null,null],'importar: nome inteiro sem os espaços das pontas; número vira texto; vazio, null ou ausente não criam o campo');
/* caderno sem aula: tudo como antes */
const c=await cad(noAu(L),'Principal');await abre(c);
ok(await x.sel('qcau')===null&&!(await ev(c=>JSON.stringify(qExport(c)).includes('"aula"'),c)),'caderno sem aula: sem filtro e sem o campo no Copiar JSON');
/* cópias feitas antes de a aula chegar: caderno de erros, simulado, Banco */
await ev(c=>{const o=qLoad(c);qErrTog(c,o.qs[0]);qErrTog(c,o.qs[2]);qErrTog(c,o.qs[4]);qErrTog(c,o.qs[5]);qErrSync();S.qa={[c]:{[o.qs[2].id]:[{d:today(),r:'E',ok:false}],[o.qs[0].id]:[{d:today(),r:'E',ok:false}]}};
 for(const [k,nome] of [['sim','Simulado t'],['bk','Banco t']]){const id=uid();qcL().push({id,subj:QAV,[k]:1,nome,n:0,ce:0,me:0,d:today()});qSave(id,{qs:o.qs.slice(0,6).map(q=>({...JSON.parse(JSON.stringify(q)),id:uid(),src:[c,q.id],ss:current().id,sd:'X'}))});window['__'+k]=id}save()},c);
const r0=await ev(c=>JSON.stringify([S.qa[c],qLoad(c).qs.map(q=>q.id)]),c);
/* Acrescentar com a aula: só preenche */
await ev((c,j)=>{ui.qimp={cad:c,bl:[{id:uid(),txt:j}],bi:0};render()},c,JSON.stringify(L));await W(200);
ok(/12 repetidas estavam sem aula e ganham/.test(await ev(()=>document.querySelector('#qzpv').textContent)),'prévia do Acrescentar avisa quantas ganham a aula');
await x.submit('#modal form[data-f=qimp]');
eq(await ev(c=>[qLoad(c).qs.length,qLoad(c).qs.map(q=>q.au).slice(0,3),ui.qimp],c),[12,[A10,A2,A4],null],'preenche as 12 sem repetir nenhuma');
eq(await ev(c=>JSON.stringify([S.qa[c],qLoad(c).qs.map(q=>q.id)]),c),r0,'respostas e códigos das questões não mudam');
eq(await ev(()=>[qLoad(__sim).qs.map(q=>q.au).slice(0,3),qLoad(__bk).qs.map(q=>q.au).slice(0,3),qLoad(qErrM().id).qs.every(q=>q.au)]),[[A10,A2,A4],[A10,A2,A4],true],'a aula chega às cópias (simulado, Banco e caderno de erros)');
await ev((c,j)=>{ui.qimp={cad:c,bl:[{id:uid(),txt:j}],bi:0};render()},c,JSON.stringify([...mkQ(1,()=>'Aula 99 - Outra'),...mkQ(1,()=>A4,'Nova')]));await W(200);
ok(!/estava/.test(await ev(()=>document.querySelector('#qzpv').textContent)),'repetida que já tem aula: a prévia não fala em preencher');await x.submit('#modal form[data-f=qimp]');
eq(await ev(c=>{const o=qLoad(c);return [o.qs.length,o.qs[0].au]},c),[13,A10],'a nova entra; a aula que já estava não é trocada');
await ev(c=>{const o=qLoad(c);o.qs.pop();qSave(c,o);save()},c);
/* Copiar JSON e colar de novo */
eq(await ev(c=>{const J=JSON.stringify(qExport(c)),K=Object.keys(JSON.parse(J)[0]);return [qParse(J).qs.map(q=>q.au).join()===qLoad(c).qs.map(q=>q.au).join(),K.slice(0,5)]},c),[true,['numero','disciplina','topico','aula','tipo']],'Copiar JSON leva a aula (depois do topico) e volta igual');
/* filtro do caderno */
await abre(c);const short=['Todas as aulas','Aula 02 (4)','Aula 04 (4)','Aula 10 (4)'],full=['Todas as aulas',A2+' (4)',A4+' (4)',A10+' (4)'];
eq(await x.opts('qcau'),D?full:short,'lista aberta: ordem numérica, '+(D?'nome completo':'nome curto'));
ok(!(await ev(()=>document.querySelector('.qzql').textContent.includes('Aula'))),'a lista do caderno e os grupos não mostram a aula');
await x.pick('qcau','aula 4');eq([...new Set(await lst(c))],[A4],'Aula 04: só as questões dela');
eq(await ev(()=>{const b=document.querySelector('.sfb[data-id=qcau]');return [b.textContent,b.title]}),['Aula 04 (4)',D?A4:'Aula'],'campo fechado curto'+(D?', nome completo ao passar o mouse':''));
eq(await ev(()=>document.querySelector('.qzsh .mut').textContent==='(4)'&&document.querySelector('[data-act=qwrong]').textContent),'Só as erradas (1)','contagem e Só as erradas seguem a aula');
await x.act('qcor','x');const nx=await ev(c=>qLoad(c).qs.filter(q=>q.or==='x'&&q.au.startsWith('Aula 04')).length,c);eq((await lst(c)).length,nx,'aula e origem valem juntas');
ok((await x.opts('qcau')).some(t=>t.startsWith('Aula 04')&&t.endsWith(`(${nx})`)),'a contagem da lista segue a origem');await x.act('qcor','all');
await ev(()=>document.querySelector('[data-qgk]').click());await W(200);await x.act('qall',c);
ok(await ev(()=>{const o=qLoad(ui.qz.cad);return ui.qz.ids.length===2&&ui.qz.ids.every(i=>{const q=o.qs.find(z=>z.id===i);return q.au.startsWith('Aula 04')&&q.tp.startsWith('Artigo')})}),'Resolver os marcados: só o assunto marcado, daquela aula');
/* na questão: a cada questão */
await ev(()=>{ui.qz.fim=false;render()});ok(await ev(()=>!document.querySelector('.qzau')&&!document.querySelector('.qzd').textContent.includes('Aula 04')),'antes de responder, nada diz a aula');
await ev(()=>qAns('C'));await W(200);eq(await ev(()=>document.querySelector('.qzau').textContent),A4,'depois de responder, o nome completo');
/* no fim: só depois de entregar */
await ev(c=>{ui.qz=null;ui.qgs=null;qStart(c,qLoad(c).qs.slice(0,2).map(q=>q.id),0);ui.qz.fim=true;render();qAns('C')},c);await W(150);
ok(await ev(()=>!document.querySelector('.qzau')),'gabarito no fim: marcada e não entregue, nada diz a aula');
await ev(()=>{ui.qz.i=1;qAns('C');qzSubmit();ui.qz.i=0;ui.qz.done=false;render()});await W(200);ok(await ev(()=>(document.querySelector('.qzau')||{}).textContent===(qLoad(ui.qz.cad).qs.find(q=>q.id===ui.qz.ids[0])||{}).au),'gabarito no fim: depois de entregar, aparece');
/* sair do caderno limpa; combinação vazia avisa */
await abre(c);eq((await lst(c)).length,12,'sair e abrir de novo volta a Todas as aulas');
const v=await cad(L.map((q,i)=>({...q,aula:i<6?A2:A4,origem:i<6?'extraida':'criada'})),'Vazio');await abre(v);await x.pick('qcau','aula 2');await x.act('qcor','c');
ok(await ev(()=>/Nenhuma questão com estes filtros/.test(document.querySelector('.qzca').textContent)&&!document.querySelector('[data-act=qall]')&&!!document.querySelector('.sfb[data-id=qcau]')),'combinação sem questões: aviso, sem Resolver, e os filtros continuam');
await ev(()=>document.querySelector('.sfb[data-id=qcau]').click());await W(150);ok(await ev(()=>document.querySelector('.qcau .ddi.dis')&&/Aula 02.*\(0\)/.test(document.querySelector('.qcau .ddi.dis').textContent)),'na lista, a aula sem questões fica indisponível');
/* nomes de todo tipo */
const N=['Português - Aula 05','Crase - Regra geral',A4,'Crase - Casos proibidos','Português - Aula 04','aula 4','Aulas 09-10 - Verbo','Classes Gramaticais',undefined];
const n=await cad(mkQ(9,i=>N[i]),'Nomes');await abre(n);
eq(await x.opts('qcau'),['Todas as aulas',(D?A4:'Aula 04')+' (2)','Português - Aula 04 (1)','Português - Aula 05 (1)',(D?'Aulas 09-10 - Verbo':'Aulas 09-10')+' (1)','Classes Gramaticais (1)','Crase - Casos proibidos (1)','Crase - Regra geral (1)','Sem aula (1)'],'nomes sem número na frente ficam inteiros e separados; "aula 4" e "Aula 04" juntas; Sem aula por último');
await x.pick('qcau','-');eq(await lst(n),[''],'Sem aula: só a que não tem');
/* onde não aparece */
const u=await cad(mkQ(4,()=>A4,'Uma'),'Uma aula');await abre(u);ok(await x.sel('qcau')===null,'uma aula só: sem filtro');
await abre(await ev(()=>__sim));ok(await x.sel('qcau')===null,'simulado: sem filtro');
const m=await cad(mkQ(4,i=>[A2,A4][i%2],'Mist').map((q,i)=>({...q,disciplina:i%2?'Física':'Química'})),'Misturado',1);await abre(m);ok(await x.sel('qcau')===null,'avulso com disciplinas misturadas: sem filtro');
/* Ver questões */
await abre(c);await ev(c=>{ui.qdx={id:c,sel:[]};render()},c);await W(200);await ev(()=>document.querySelector('#modal [data-qdxall]').click());await W(150);await x.pick('qdxau','aula 4');
eq(await ev(()=>[qDxVis().length,ui.qdx.sel.length,document.querySelectorAll('#modal [data-qdx]').length]),[4,4,4],'Ver questões: mostra só a aula e desmarca as que saem da vista');
/* caderno de erros */
await ev(()=>{ui.qdx=null;tab='qz';ui.qcad=null;render()});await ev(()=>{const f=qErr().f;f.a='';const s=current().id;ui.qerg=s;ui.qcad=qErrM().id;render()});await W(200);
eq(await x.opts('qefa'),D?['Todas as aulas',A2+' (1)',A4+' (2)',A10+' (1)']:['Todas as aulas','Aula 02 (1)','Aula 04 (2)','Aula 10 (1)'],'caderno de erros: filtro Aula');
await x.pick('qefa','aula 4');ok(await ev(()=>qCadQs(ui.qcad).length===2&&/2 de 4 questões/.test(document.querySelector('.qzefn').textContent)),'caderno de erros: só a aula, com "2 de 4 questões"');
await x.act('qefx');ok(await ev(()=>qCadQs(ui.qcad).length===4&&!qErr().f.a),'Limpar filtros tira a aula');
await x.pick('qefa','aula 4');await ev(()=>{const e=document.createElement('button');e.dataset.act='qerrgo';e.dataset.id=S.subjects.filter(s=>!s.of&&!gone(s)&&s.id!==current().id)[0].id;document.body.appendChild(e);e.click();e.remove()});await W(200);ok(await ev(()=>!qErr().f.a),'trocar de disciplina desfaz a aula');
/* outro plano: a cópia leva a aula */
eq(await ev(c=>{const o=qLoad(c),n0=qcL().length;S.plans=S.plans||[];S.plans.push({id:'pt',name:'Outro'});S.planData=S.planData||{};S.planData.pt={qc:[{...qcM(c),id:'cop'}]};qSave('cop',{qs:JSON.parse(JSON.stringify(o.qs))});ui.qimp={subj:QAV,src:{pl:'pt',id:'cop'}};qCpSave(ui.qimp);const m=qcL()[qcL().length-1];return [qcL().length-n0,qLoad(m.id).qs.map(q=>q.au).join()===o.qs.map(q=>q.au).join()]},c),[1,true],'Copiar de outro plano leva a aula');
/* backup e restaurar */
const bk=await ev(async()=>{let B=null;const o=URL.createObjectURL;URL.createObjectURL=b=>{B=b;return o.call(URL,b)};const k=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=()=>{};bkOut();URL.createObjectURL=o;HTMLAnchorElement.prototype.click=k;return B.text()});
eq(JSON.parse(bk).qbank[c].qs.map(q=>q.au).slice(0,3),[A10,A2,A4],'backup leva a aula');
fs.writeFileSync(`saida/qzaula-${w}.json`,bk);await ev(()=>{Object.keys(localStorage).filter(k=>k.startsWith('ciclo-q-')).forEach(k=>localStorage.removeItem(k))});await p.reload();await W(500);
const [fc]=await Promise.all([p.waitForFileChooser(),ev(()=>bkIn())]);await fc.accept([`saida/qzaula-${w}.json`]);await W(900);
await ev(()=>{const b=[...document.querySelectorAll('#modal button')].find(b=>/restaurar|substituir/i.test(b.textContent));if(b)b.click()});await W(900);
eq(await ev(c=>((qLoad(c)||{}).qs||[]).map(q=>q.au).slice(0,3),c),[A10,A2,A4],'restaurar o backup traz a aula de volta');
ok(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem para o lado');ok(!errs.length,'sem erros de script '+errs.slice(0,3).join(' | '));
await b.close();console.log(bad?`${bad} falhas`:'tudo certo');process.exit(bad?1:0);
