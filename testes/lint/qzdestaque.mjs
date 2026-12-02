/* Trecho destacado nas questões (formato 1.2.4): [[trecho]] no JSON marca o que era sublinhado ou em negrito no original.
   - Importador: a marca errada (aberta sem fechar, ]] sem [[, vazia, com espaço logo dentro, uma dentro da outra, colchete solto como [[um],[outro]]) deixa a questão de fora,
     dizendo o campo; a questão que fala em termo destacado sem nenhuma marca entra, com aviso na prévia.
   - Tela: texto base, enunciado, comando, alternativa (também embaralhada) e comentário mostram o trecho sublinhado e em negrito, sem os colchetes;
     o texto visível é o original, letra por letra. Listas (caderno, Excluir questões) mostram o texto sem as marcas.
   - Editar a questão: mostra os colchetes; marca errada não salva (aviso), marca certa salva. Copiar JSON leva as marcas.
   - Repetidas: com ou sem a marca, é a mesma questão.
   Uso: node lint/qzdestaque.mjs [largura=390]   FOTOS=1 grava as fotos em saida/destaque-* */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390),FOTOS=!!process.env.FOTOS;let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.qfim={rv:false,cad:false};
const Q=[
 {numero:65,tipo:'ME',disciplina:'Português',topico:'Formação de palavras',texto_base:'Leio o jornal e já no parágrafo seguinte caio de boca […] no [[saboreio]] do último barbarismo ouvido na esquina.',comando:'',
  enunciado:'No trecho ‘e já no parágrafo seguinte caio de boca […] no [[saboreio]] do último barbarismo ouvido na esquina’, o processo de formação da palavra sublinhada é:',
  alternativas:{A:'derivação regressiva',B:'derivação sufixal',C:'composição por aglutinação',D:'o mesmo de [[acerca]], que é composição'},gabarito:'A',
  comentario:{o_correto_e:'**Saboreio** vem do verbo saborear: derivação regressiva.'}},
 {numero:91,tipo:'CE',enunciado:'Na frase ‘O [[bem]] mais precioso é o tempo: gaste-o bem’, o termo destacado é um substantivo.',gabarito:'C'},
 {numero:102,tipo:'ME',texto_base:'A [[CONQUISTA]](1) do espaço [[ESCOLAR]](2) pelos alunos começou cedo.',enunciado:'Os termos 1 e 2 destacados são, respectivamente:',alternativas:{A:'substantivo e adjetivo',B:'adjetivo e substantivo',C:'dois substantivos'},gabarito:'A'},
 {numero:7,tipo:'CE',enunciado:'No trecho ‘A crítica do editorial é mesmo cortante’, o termo destacado é adjetivo.',gabarito:'C'}, /* sem marca: entra com aviso */
 {numero:8,tipo:'CE',enunciado:'Marca [[aberta sem fechar.',gabarito:'C'},
 {numero:9,tipo:'ME',enunciado:'Assinale.',alternativas:{A:'certo',B:'fecha]] sem abrir'},gabarito:'A'},
 {numero:10,tipo:'CE',texto_base:'Texto com [[ ]] vazia.',enunciado:'Item.',gabarito:'E'},
 {numero:11,tipo:'CE',enunciado:'Uma [[dentro [[da]] outra]].',gabarito:'E'},
 {numero:12,tipo:'CE',enunciado:'Espaço [[ junto ]] da marca.',gabarito:'E'},
 {numero:13,tipo:'ME',enunciado:'Os termos destacados no trecho “[[Queridos advogados],[queridos defensores]], não chamem de amor” são:',alternativas:{A:'sujeito',B:'vocativo'},gabarito:'B'}];
const J=JSON.stringify(Q,null,1);
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const shot=async n=>{if(FOTOS){await W(250);await p.screenshot({path:`saida/destaque-${n}-${w}.png`})}};
/* ===== importador e prévia */
const P=await ev(j=>{const r=qPrev({txt:j});return {n:r.qs.map(q=>q.n),bad:r.bad,nhl:r.nhl}},J);
ok(P.n.join()==='65,91,102,7','entram as quatro certas: '+P.n.join());
const B=P.bad.join(' | ');
ok(/questão 8: marca “\[\[” aberta sem fechar no enunciado/.test(B),'aberta sem fechar, no enunciado');
ok(/questão 9: “\]\]” sem “\[\[” antes na alternativa B/.test(B),']] sem [[, na alternativa B');
ok(/questão 10: marca vazia \[\[ \]\] no texto base/.test(B),'marca vazia, no texto base');
ok(/questão 11: marca dentro de marca no enunciado/.test(B),'marca dentro de marca');
ok(/questão 12: espaço logo dentro da marca no enunciado/.test(B),'espaço logo dentro da marca');
ok(/questão 13: colchete solto dentro da marca \(para dois trechos, use \[\[um\]\], \[\[outro\]\]\) no enunciado/.test(B),'colchete solto: [[um],[outro]]');
ok(await ev(()=>qHlChk('no [[caio […] no saboreio]] e [[cortante]]')===''&&qHl('no [[caio […] no saboreio]] e [[cortante]]')==='no <u class="qzdq">caio […] no saboreio</u> e <u class="qzdq">cortante</u>'),'um […] inteiro dentro da marca pode, e aparece destacado');
ok(P.nhl.join()==='7','aviso: a 7 fala em termo destacado sem marca ('+P.nhl.join()+')');
await ev(j=>{const s=actives()[0];ui.qimp={subj:s.of||s.id,cad:null,ses:'',nome:'Português destacado',txt:j};render()},J);await W(400);
const pv=await ev(()=>document.querySelector('#modal .qzpv').textContent);
ok(/6 com problema/.test(pv)&&/A questão 7 fala em termo destacado, mas nenhum trecho está marcado com \[\[ \]\]\. Ela entra assim mesmo\./.test(pv),'prévia: problemas e aviso '+pv.slice(0,60));
await shot('previa');
await ev(()=>{ui.qimp=null;render()});
/* ===== caderno com as quatro */
const cad=await ev(j=>{const s=actives()[0],id=uid(),P=qPrev({txt:j});qcL().push({id,subj:s.of||s.id,nome:'Português destacado',n:P.qs.length,ce:P.ce,me:P.me,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;save();render();return id},J);await W(300);
const raw=await ev(c=>qLoad(c).qs[0].en,cad);ok(raw.includes('[[saboreio]]'),'o texto guardado leva a marca');
ok(await ev(c=>{const q=qLoad(c).qs[0],q2={...q,en:qPl(q.en),tb:qPl(q.tb),al:Object.fromEntries(Object.entries(q.al).map(([k,v])=>[k,qPl(v)]))};return qKey(q)===qKey(q2)},cad),'repetida: com ou sem a marca, a mesma chave');
/* tela da questão */
const tela=async i=>{await ev(([c,i])=>{ui.qz=null;const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i,res:{},fix:false})},[cad,i]);await W(350)};
await tela(0);
const T=await ev(()=>{const d=document.querySelector('.qzd'),hl=s=>[...d.querySelectorAll(s+' .qzdq')].map(e=>e.textContent);
 const al=[...d.querySelectorAll('.qzotx')].map(e=>({t:e.textContent,h:[...e.querySelectorAll('.qzdq')].map(x=>x.textContent)}));
 const u=d.querySelector('.qzdq'),cs=u&&getComputedStyle(u);
 return {tb:hl('.qztb'),en:hl('.qzen'),al,ent:d.querySelector('.qzen').textContent,tbt:d.querySelector('.qztb').textContent,vis:d.innerText.includes('[['),deco:cs&&cs.textDecorationLine,fw:cs&&+cs.fontWeight}});
ok(T.tb.join()==='saboreio'&&T.en.join()==='saboreio','texto base e enunciado: "saboreio" destacado');
ok(T.ent==='No trecho ‘e já no parágrafo seguinte caio de boca […] no saboreio do último barbarismo ouvido na esquina’, o processo de formação da palavra sublinhada é:'&&T.tbt==='Leio o jornal e já no parágrafo seguinte caio de boca […] no saboreio do último barbarismo ouvido na esquina.','o texto visível é o original, sem colchetes');
ok(!T.vis,'nenhum [[ na tela');
ok(T.deco==='underline'&&T.fw>=700,'sublinhado e em negrito ('+T.deco+', '+T.fw+')');
const ac=T.al.find(a=>a.t.includes('acerca'));ok(ac&&ac.h.join()==='acerca'&&ac.t==='o mesmo de acerca, que é composição'&&T.al.filter(a=>a.h.length).length===1,'alternativa: a marca acompanha o texto, em qualquer lugar ('+T.al.map(a=>a.t.slice(0,8)).join(' / ')+')');
await shot('questao');
await ev(()=>qAns('A'));await W(400);
ok(await ev(()=>[...document.querySelectorAll('.qzfs .qzdq, .qzfs b')].map(e=>e.textContent).join())==='Saboreio','comentário: o negrito ** continua');
await shot('resposta');
await tela(1);
ok(await ev(()=>{const e=document.querySelector('.qzen');return e.textContent==='Na frase ‘O bem mais precioso é o tempo: gaste-o bem’, o termo destacado é um substantivo.'&&[...e.querySelectorAll('.qzdq')].length===1&&e.querySelector('.qzdq').nextSibling.textContent.startsWith(' mais')}),'palavra repetida: só a ocorrência marcada fica destacada');
await tela(2);
ok(await ev(()=>{const e=document.querySelector('.qztb');return [...e.querySelectorAll('.qzdq')].map(x=>x.textContent).join()==='CONQUISTA,ESCOLAR'&&e.textContent.includes('CONQUISTA(1) do espaço ESCOLAR(2)')}),'numerados: CONQUISTA(1) e ESCOLAR(2), a numeração fora do destaque');
await shot('numerados');
await ev(()=>{ui.qz=null;render()});await W(250);
/* listas (com os grupos de tópico abertos) */
for(let k=0;k<4;k++){await ev(()=>{const e=[...document.querySelectorAll("[data-act=qgtog]")].find(e=>e.getAttribute("aria-expanded")!=="true");if(e)e.click()});await W(200)}
ok(await ev(()=>document.querySelectorAll(".qzq").length)===4,"lista do caderno: as quatro questões");await shot("lista");
ok(await ev(()=>{const t=[...document.querySelectorAll('.qzq .qzqt')].map(e=>e.textContent+(e.querySelector('[title]')||{}).title).join(' ');return t.includes('saboreio')&&!t.includes('[[')}),'lista do caderno: sem colchetes');
await ev(c=>{const m=qcM(c);ui.qed={id:c,nome:m.nome,ses:''};render()},cad);await W(250);await x.act('qdxgo',cad);await W(300);
ok(await ev(()=>{const t=document.querySelector('#modal').textContent;return t.includes('saboreio')&&!t.includes('[[')}),'Excluir questões: sem colchetes');
await ev(()=>{ui.qdx=null;ui.qed=null;ui.qedBack=null;render()});await W(200);
/* Editar a questão */
await ev(c=>{const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i:1,res:{},fix:false});qAns('C');ui.qeq={cad:c,id:ui.qz.ids[1]};render()},cad);await W(350);
ok(await ev(()=>document.querySelector('#modal textarea[name=qen]').value.includes('[[bem]]')),'Editar a questão mostra os colchetes');
const setEn=v=>ev(v=>{const t=document.querySelector('#modal textarea[name=qen]');t.value=v},v);
await setEn('Na frase ‘O [[bem mais precioso é o tempo: gaste-o bem’.');await x.submit('#modal form[data-f=qeq]');await W(300);
ok(await ev(()=>!!ui.qeq&&/Marca de destaque: marca “\[\[” aberta sem fechar no enunciado\./.test((document.querySelector('#undo')||{}).textContent||'')),'marca errada não salva e avisa');
ok(await ev(c=>qLoad(c).qs[1].en.includes('[[bem]] mais'),cad),'o texto guardado não mudou');
await setEn('Na frase ‘O bem mais [[precioso]] é o tempo: gaste-o bem’, o termo destacado é um substantivo.');await x.submit('#modal form[data-f=qeq]');await W(300);
ok(await ev(c=>!ui.qeq&&qLoad(c).qs[1].en.includes('[[precioso]]'),cad),'marca certa salva');
ok(await ev(()=>document.querySelector('.qzen .qzdq').textContent==='precioso'),'a tela mostra o destaque novo');
await ev(()=>{ui.qz=null;render()});
/* Copiar JSON */
ok(await ev(c=>{const L=qExport(c);return L[0].enunciado.includes('[[saboreio]]')&&L[0].alternativas.D.includes('[[acerca]]')&&L[2].texto_base.includes('[[CONQUISTA]](1)')},cad),'Copiar JSON leva as marcas');
ok(!errs.length,'sem erros no console '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
