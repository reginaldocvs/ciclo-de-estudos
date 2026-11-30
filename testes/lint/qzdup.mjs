/* Importar: o trecho repetido entre chaves sai (o Gemini às vezes copia a mesma frase duas vezes):
   - comando igual ao enunciado → comando vazio;
   - texto base que termina com o comando (ou com o enunciado) → o fim repetido sai do texto base;
   - texto base igual ao enunciado → null; sem repetição, nada muda (e quebras de linha do texto base ficam).
   Uso: node lint/qzdup.mjs [largura=390] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||390);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.sessions=[];delete S0.qc;delete S0.qa;S0.qfim={cad:false};
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:w<500?844:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const AL={A:'um',B:'dois',C:'três'};
const J=[
 {numero:1,tipo:'CE',texto_base:'Antony, estrangeiro não domiciliado, estava de férias no país. A partir dessa situação hipotética, julgue os itens seguintes de acordo com a jurisprudência do STF.',comando:'A partir dessa situação hipotética, julgue os itens seguintes de acordo com a jurisprudência do STF.',enunciado:'Antony não poderá ser paciente de habeas corpus.',gabarito:'E'},
 {numero:2,tipo:'ME',texto_base:'Maria, cidadã mexicana, reside há um ano no Brasil.',comando:'O advogado respondeu, corretamente, que os referidos direitos:',enunciado:'O advogado respondeu,  corretamente, que os referidos direitos:',alternativas:AL,gabarito:'B'},
 {numero:3,tipo:'ME',texto_base:'Pedro entendia que estava protegido.\nAo consultar um especialista, foi esclarecido que os direitos fundamentais',comando:'',enunciado:'Ao consultar um especialista, foi esclarecido que os direitos fundamentais',alternativas:AL,gabarito:'A'},
 {numero:4,tipo:'CE',texto_base:'É correto conceituar Constituição como lei fundamental.',comando:'Julgue o item.',enunciado:'É correto conceituar Constituição como lei fundamental.',gabarito:'C'},
 {numero:5,tipo:'CE',texto_base:'Primeiro parágrafo.\nSegundo parágrafo.',comando:'Julgue o item a seguir.',enunciado:'Uma afirmação diferente.',gabarito:'C'}];
const r=await ev(j=>qParse(j).qs.map(q=>({tb:q.tb,cm:q.cm,en:q.en})),JSON.stringify(J));
ok(r[0].tb==='Antony, estrangeiro não domiciliado, estava de férias no país.'&&r[0].cm.startsWith('A partir dessa situação')&&r[0].en.startsWith('Antony não'),'texto base que termina com o comando: o fim repetido sai '+JSON.stringify(r[0]));
ok(r[1].cm===''&&r[1].en.startsWith('O advogado')&&r[1].tb.startsWith('Maria'),'comando igual ao enunciado (mesmo com espaço a mais): o comando fica vazio '+JSON.stringify(r[1]));
ok(r[2].tb==='Pedro entendia que estava protegido.'&&r[2].cm==='','texto base que termina com o enunciado: o fim repetido sai '+JSON.stringify(r[2]));
ok(r[3].tb===null&&r[3].cm==='Julgue o item.','texto base igual ao enunciado: vira null '+JSON.stringify(r[3]));
ok(r[4].tb==='Primeiro parágrafo.\nSegundo parágrafo.'&&r[4].cm==='Julgue o item a seguir.','sem repetição: nada muda, e a quebra de linha fica '+JSON.stringify(r[4]));
/* aspa curva no começo de um texto (o Gemini às vezes erra): o app conserta e lê; JSON válido não muda */
const BQ='[\n {\n  "numero": 1,\n  "tipo": "CE",\n  "enunciado": "Afirmação um.",\n  "gabarito": "E",\n  "comentario": {\n   "onde_esta_o_erro": \u201cum trecho\u201d, por restrição.",\n   "o_correto_e": \u201ctexto todo curvo\u201d\n  }\n },\n {\n  "numero": 2,\n  "tipo": "CE",\n  "enunciado": "Diz: \u201cassim\u201d.",\n  "gabarito": "C"\n }\n]';
let q=await ev(j=>{const P=qParse(j);return P.err?{err:P.err}:{n:P.qs.length,oe:P.qs[0].c.oe,oc:P.qs[0].c.oc,en2:P.qs[1].en}},BQ);
ok(q.n===2&&q.oe==='\u201cum trecho\u201d, por restrição.'&&q.oc==='\u201ctexto todo curvo\u201d'&&q.en2==='Diz: \u201cassim\u201d.','aspa curva no começo do texto (e o texto todo entre curvas): o app conserta e lê '+JSON.stringify(q));
q=await ev(j=>qParse(j).err||'',BQ.replace('"gabarito": "C"','"gabarito": "C",,'));
ok(/JSON está quebrado/.test(q),'outro defeito continua com a mensagem de JSON quebrado '+JSON.stringify(q));
/* o texto veio só no comando (enunciado vazio): vira o enunciado; com os dois, nada muda; sem nenhum, fica de fora */
q=await ev(j=>{const P=qParse(j);return {n:P.qs.length,bad:P.bad||[],q:P.qs.map(q=>({cm:q.cm,en:q.en}))}},JSON.stringify([{numero:1,tipo:'ME',comando:'Ana pediu certidão. A exigência é',enunciado:'',alternativas:AL,gabarito:'A'},{numero:2,tipo:'CE',comando:'Julgue o item.',enunciado:'Afirmação.',gabarito:'C'},{numero:3,tipo:'CE',comando:'',enunciado:'',gabarito:'C'}]));
ok(q.n===2&&q.q[0].en==='Ana pediu certidão. A exigência é'&&q.q[0].cm===''&&q.q[1].cm==='Julgue o item.'&&q.q[1].en==='Afirmação.'&&q.bad.length===1&&/questão 3: sem enunciado/.test(q.bad[0]),'texto só no comando: vira o enunciado; sem texto nenhum, fica de fora '+JSON.stringify(q));
/* na tela: a frase aparece uma vez só */
await ev(j=>{const s=current(),P=qPrev({txt:j}),id=uid();qcL().push({id,subj:QAV,nome:'Repetidos',n:P.qs.length,ce:3,me:2,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;qzOpen({cad:id,ids:P.qs.map(q=>q.id),i:1,res:{},fix:false});save();render()},JSON.stringify(J));await W(400);
const t=await ev(()=>(document.querySelector('.qzd')||document.body).innerText);
ok((t.match(/O advogado respondeu/g)||[]).length===1,'na tela, a frase do comando aparece uma vez');
await p.screenshot({path:`saida/qzdup-${w}.png`});
ok(!errs.length,'sem erros de script '+errs.join(' | '));
await b.close();process.exit(bad?1:0);
