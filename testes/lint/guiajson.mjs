/* Conferência do guia de questões: cada regra da seção 11 (Especificação do formato, 1.2.4) do
   Documentos/Guia_Questoes_Exportacao_JSON_NotebookLM.md, conferida no app como está escrita.
   11.2 campos · 11.3 como o app importa · 11.4 como o app exibe. Cada linha diz a regra do guia (§).
   Uso: node lint/guiajson.mjs [largura=1280] */
import {open,mk,W} from './lib.mjs';import fs from 'fs';
const w=+(process.argv[2]||1280);let bad=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)bad++};
const S0=JSON.parse(fs.readFileSync('dados/exemplo.json','utf8'));S0.timer={running:false,start:0,acc:0};S0.sx=false;S0.qfim={rv:false,cad:false};delete S0.qc;delete S0.qa;delete S0.qerr;
const {b,p,errs}=await open({data:{'ciclo-estudos-v2':JSON.stringify(S0),'ciclo-welcome-skip':'1'},w,h:900});const x=mk(p);const ev=(f,...a)=>x.ev(f,...a);
const pv=(txt,o={})=>ev(([t,o])=>{const r=qPrev({txt:t,...o});return r.err?{err:r.err}:{n:r.qs.map(q=>q.n),bad:r.bad,dup:r.dup,cut:r.cut,nhl:r.nhl,twn:r.twn,qs:r.qs}},[txt,o]);
const C0={por_que_certa:null,onde_esta_o_erro:null,o_correto_e:null,alternativas_erradas:null,comentario_do_arquivo:null};
const ce=(n,en,g='C',o={})=>({numero:n,disciplina:'Português',topico:'Crase',tipo:'CE',nivel:'médio',texto_base:null,comando:'Julgue o item a seguir.',enunciado:en,alternativas:null,gabarito:g,origem:'criada',comentario:{...C0},...o});
const me=(n,en,al,g,o={})=>({numero:n,disciplina:'Português',topico:'Crase',tipo:'ME',nivel:'difícil',texto_base:null,comando:'Assinale a opção correta.',enunciado:en,alternativas:al,gabarito:g,origem:'extraida',comentario:{...C0},...o});
const J=a=>JSON.stringify(a,null,1);

/* ===== 11.1 e 11.3 (2): estrutura, cercas, texto fora, arrays colados */
let r=await pv('Aqui estão as questões:\n```json\n'+J([ce(1,'Item um.'),ce(2,'Item dois.')])+'\n```\nBons estudos!');
ok(r.n&&r.n.join()==='1,2','§11.3(2) texto fora da lista e cercas ```json são ignorados');
r=await pv(J([ce(1,'Primeiro bloco.')])+'\n'+J([ce(2,'Segundo bloco (Mais).')]));
ok(r.n&&r.n.join()==='1,2','§11.1/§11.3(2) dois arrays colados (Mais) viram uma lista só');
r=await pv(J([ce(1,'O trecho "],[" faz parte do texto e não pode mudar.')]));
ok(r.qs&&r.qs[0].en.includes('],['),'§11.3(2) a junção só age quando o bloco não lê: "],[" dentro do texto fica');

/* ===== 11.3 (1): JSON quebrado */
r=await pv('[\n {"numero":1,"tipo":"CE","enunciado":"Ok.","gabarito":"C"},\n {"numero":2,"tipo":"CE","enunciado":"Quebrado,"gabarito":"C"}\n]');
ok(r.err&&/quebrado perto da questão 2 \(linha \d+\)/.test(r.err)&&/refaça em JSON válido/.test(r.err),'§11.3(1) JSON quebrado não importa e diz perto de qual questão e linha: '+(r.err||'').slice(0,80));

/* ===== 11.3 (2): tipo ausente, gabarito por extenso */
r=await pv(J([{numero:1,enunciado:'Sem tipo, com alternativas.',alternativas:{A:'a',B:'b'},gabarito:'B'},{numero:2,enunciado:'Sem tipo, sem alternativas.',gabarito:'Certo'},ce(3,'Errado por extenso.','Errado'),me(4,'Letra por extenso.',{A:'x',B:'y',C:'z'},'Letra B')]));
ok(r.qs&&r.qs[0].t==='ME'&&r.qs[1].t==='CE','§11.3(2) tipo ausente: ME com alternativas, CE sem');
ok(r.qs&&r.qs[1].g==='C'&&r.qs[2].g==='E'&&r.qs[3].g==='B','§11.3(2) gabarito aceita "Certo", "Errado" e "Letra B"');

/* ===== 11.3 (3): campos ausentes e desconhecidos */
r=await pv(J([{numero:1,disciplina:'Português',topico:'Crase',tipo:'CE',texto_base:null,comando:'Julgue.',enunciado:'JSON 1.0, sem nivel, origem nem comentario_do_arquivo.',alternativas:null,gabarito:'E',comentario:{por_que_certa:null,onde_esta_o_erro:'x',o_correto_e:'y',alternativas_erradas:null},campo_novo:'ignorar',outro:{a:1}}]));
ok(r.qs&&r.qs.length===1&&!r.qs[0].nv&&!r.qs[0].or&&!r.qs[0].c.ca&&!('campo_novo' in r.qs[0]),'§11.3(3) campos ausentes contam como null e desconhecidos são ignorados');

/* ===== 11.3 (4): questão com problema fica de fora, as outras entram */
r=await pv(J([ce(1,'Boa.'),{numero:2,tipo:'CE',gabarito:'C'},{numero:3,tipo:'VF',enunciado:'Tipo errado.',gabarito:'C'},me(4,'Uma alternativa só.',{A:'só'},'A'),ce(5,'Gabarito inválido.','X'),me(6,'Letra fora.',{A:'a',B:'b'},'D'),ce(7,'Marca [[aberta.'),ce(8,'Fecha]] sem abrir.'),ce(9,'Vazia [[ ]] aqui.'),ce(10,'Espaço [[ dentro]].'),ce(11,'Uma [[dentro [[da]] outra]].'),ce(12,'Solto [[um],[outro]].'),me(13,'Alternativa com marca errada.',{A:'ok',B:'fecha]]'},'A'),ce(14,'Boa também.','E')]));
const B=(r.bad||[]).join(' | ');
ok(r.n&&r.n.join()==='1,14','§11.3(4) as com problema ficam de fora e as boas entram ('+(r.n||[]).join()+')');
[[2,/questão 2: sem enunciado/],[3,/questão 3: tipo “VF”/],[4,/questão 4: múltipla escolha sem alternativas/],[5,/questão 5: gabarito de Certo\/Errado deve ser C ou E/],[6,/questão 6: o gabarito D não está nas alternativas/],
 [7,/questão 7: .*aberta sem fechar no enunciado/],[8,/questão 8: .*sem “\[\[” antes no enunciado/],[9,/questão 9: marca vazia/],[10,/questão 10: espaço logo dentro da marca/],[11,/questão 11: marca dentro de marca/],[12,/questão 12: colchete solto/],[13,/questão 13: .*na alternativa B/]]
 .forEach(([n,re])=>ok(re.test(B),`§11.3(4) motivo da questão ${n} na prévia`));

/* ===== 11.3 (5): ID próprio; numero repetido entre listas */
r=await pv(J([ce(1,'Lista um, questão um.')])+J([ce(1,'Lista dois, questão um.')]));
ok(r.qs&&r.qs.length===2&&r.qs[0].id&&r.qs[0].id!==r.qs[1].id,'§11.3(5) cada questão ganha ID próprio; numero repetido não atrapalha');

/* ===== 11.3 (6): repetidas */
r=await pv(J([ce(1,'A crase é facultativa antes de nomes de mulher.'),ce(2,'A crase é facultativa antes de nomes de mulher'),ce(3,'A crase é [[facultativa]] antes de nomes de mulher.'),me(4,'Assinale.',{A:'um',B:'dois'},'A'),me(5,'Assinale.',{A:'um',B:'três'},'A')]));
ok(r.n&&r.n.join()==='1,4,5'&&r.dup===2,'§11.3(6) repetidas no bloco (pontuação e [[ ]] não contam; ME só com as mesmas alternativas) não entram; a prévia conta '+(r&&r.dup));
const cad=await ev(t=>{const s=actives()[0],id=uid(),P=qPrev({txt:t});qcL().push({id,subj:s.of||s.id,nome:'Guia A',n:P.qs.length,ce:P.ce,me:P.me,d:today()});qSave(id,{qs:P.qs});save();return id},J([ce(1,'Já está no caderno.'),ce(2,'Também está.')]));
r=await pv(J([ce(1,'Já está no caderno.'),ce(2,'Nova.')]),{cad});
ok(r.n&&r.n.join()==='2'&&r.dup===1,'§11.3(6) repetida do próprio caderno não entra');
const k0=await ev(t=>qParse(t).qs.map(qKey),J([ce(1,'Do bloco anterior.')]));
r=await pv(J([ce(1,'Do bloco anterior.'),ce(2,'Nova de novo.')]),{ex:k0});
ok(r.n&&r.n.join()==='2'&&r.dup===1,'§11.3(6) repetida de um bloco anterior da mesma importação não entra');

/* ===== 11.3 (7) e (8): texto como veio; sem gabarito */
r=await pv(J([ce(1,'   Art. 5º, inciso 3: prazo de 15 dias e R$ 1.000,00 (lei 8.112/1990).  '),{...ce(2,'Extraída sem gabarito.'),gabarito:null},{...ce(3,'Gabarito vazio.'),gabarito:''}]));
ok(r.qs&&r.qs[0].en==='Art. 5º, inciso 3: prazo de 15 dias e R$ 1.000,00 (lei 8.112/1990).','§11.3(7) o texto entra como veio (números ficam), só sem espaços nas pontas');
ok(r.qs&&r.qs[1].g===null&&r.qs[2].g===null,'§11.3(8) gabarito null ou vazio: entra sem gabarito');

/* ===== 11.3 (9): avisos na prévia */
r=await pv(J([me(1,'Com comentário cortado.',{A:'a',B:'b'},'A',{comentario:{...C0,por_que_certa:'x',comentario_do_arquivo:'Letra a. O professor explica que... e para.'}}),me(2,'Com [...] só.',{A:'a',B:'b'},'B',{comentario:{...C0,comentario_do_arquivo:'O trecho [...] foi omitido. Letra b.'}}),ce(3,'O termo sublinhado na frase é um advérbio.'),ce(4,'Já está no caderno.')]));
ok(r.cut&&r.cut.join()==='1','§11.3(9) aviso de comentário do professor com reticências (fora de [...]): '+(r.cut||[]).join());
ok(r.nhl&&r.nhl.join()==='3','§11.3(9) aviso de termo "sublinhado" sem marca [[ ]]: '+(r.nhl||[]).join());
ok(r.twn&&r.twn.join()==='4','§11.3(9) aviso de questão igual em outro caderno do plano: '+(r.twn||[]).join());
r=await pv(J([{...ce(1,'Com id_app.'),id_app:'abc123'},{...ce(2,'Extraída.'),origem:'extraida'}]));
ok(r.qs&&r.qs[0].lk==='abc123'&&r.qs[1].or==='x'&&r.qs[0].or==='c','§11.2 id_app liga as questões; origem extraida/criada é guardada');
/* a prévia na tela mostra os avisos e os problemas */
await ev(t=>{const s=actives()[0];ui.qimp={subj:s.of||s.id,cad:null,ses:'',nome:'Guia B',txt:t};tab='qz';render()},J([ce(1,'O termo sublinhado é advérbio.'),ce(2,'Sem fechar [[aqui.'),ce(3,'Já está no caderno.')]));await W(400);
const PV=await ev(()=>(document.querySelector('#modal .qzpv')||{}).textContent||'');
ok(/1 com problema/.test(PV)&&/A questão 1 fala em termo destacado/.test(PV),'§11.3(4)(9) a prévia na tela lista o problema e o aviso: '+PV.slice(0,90));
ok(/A questão 3 já está em “Guia A”/.test(PV),'§11.3(9) a prévia na tela avisa a questão de outro caderno');
await ev(()=>{ui.qimp=null;render()});

/* ===== 11.4: como o app exibe */
const LONG='Texto da prova. '.repeat(60)+'Assinale a alternativa em que o termo destacado exerce a função de sujeito, de acordo com o texto lido.';
const QS=[
 me(1,'Assinale a opção em que a crase está correta.',{A:'Fui à escola.',B:'Vou à pé.',C:'Cheguei à uma hora.',D:'Refiro-me à você.'},'A',{texto_base:'Título do texto\n\nPrimeiro parágrafo da prova.\n\nSegundo parágrafo.\n(Fonte: jornal)',comentario:{...C0,por_que_certa:'Escola é feminina e admite artigo.',alternativas_erradas:{B:'Não há crase antes de palavra masculina.',C:'Antes de hora determinada há crase, mas o caso é outro.',D:'Não há crase antes de pronome de tratamento.'}}}),
 ce(2,'A crase é obrigatória antes de verbo.','E',{comentario:{...C0,onde_esta_o_erro:'Antes de verbo não há crase.',o_correto_e:'A crase **não ocorre** antes de verbo.'}}),
 me(3,'Questão do professor.',{A:'primeira',B:'segunda',C:'terceira',D:'quarta'},'B',{comentario:{...C0,comentario_do_arquivo:'a) Errada. Primeira. b) Certa. Segunda. c) Errada. Terceira. Letra b.'}}),
 {...ce(4,'Extraída sem gabarito no arquivo.'),gabarito:null,origem:'extraida'},
 ce(5,'Sem nenhum comentário.','C'),
 {...me(6,LONG,{A:'um',B:'dois'},'A'),texto_base:null},
 ce(7,'A crase indica a fusão de duas vogais.','C',{comentario:{...C0,por_que_certa:'É a fusão da preposição a com o artigo a.'}})];
const cad2=await ev(t=>{const s=actives()[0],id=uid(),P=qPrev({txt:t});qcL().push({id,subj:s.of||s.id,nome:'Guia exibe',n:P.qs.length,ce:P.ce,me:P.me,d:today()});qSave(id,{qs:P.qs});tab='qz';ui.qcad=id;save();render();return id},J(QS));await W(300);
const tela=async i=>{await ev(([c,i])=>{ui.qz=null;const o=qLoad(c);qzOpen({cad:c,ids:o.qs.map(q=>q.id),i,res:{},fix:false})},[cad2,i]);await W(350)};
const txt=()=>ev(()=>document.querySelector('.qzd').innerText);
/* antes de responder */
await tela(0);let T=await txt();
ok(T.includes('Título do texto')&&T.includes('Primeiro parágrafo')&&T.includes('Assinale a opção em que a crase')&&T.includes('Fui à escola.'),'§11.4 antes de responder: texto base, enunciado e alternativas');
ok(!/Por que está certa|Escola é feminina|Você acertou|Você errou/.test(T),'§11.4 antes de responder: nunca o gabarito nem o comentário');
ok(await ev(()=>{const t=document.querySelector('.qztb'),e=document.querySelector('.qzen');return !!t&&!!e&&parseFloat(getComputedStyle(t).fontSize)<parseFloat(getComputedStyle(e).fontSize)&&t.innerText.split('\n').filter(Boolean).length>=3}),'§11.4 texto base num quadro à parte, letra menor, com as quebras de linha');
ok(T.includes('Crase')&&!/difícil|Nível/i.test(T),'§11.4 o tópico aparece; o nível, só depois de responder');
/* embaralha sem comentário do professor; não embaralha com ele */
const ordem=async i=>{await tela(i);return ev(()=>[...document.querySelectorAll('.qzotx')].map(e=>e.textContent).join('|'))};
const o1=new Set();for(let k=0;k<8;k++)o1.add(await ordem(0));
ok(o1.size>1,'§11.4 em ME as alternativas mudam de lugar a cada vez ('+o1.size+' ordens em 8)');
const o3=new Set();for(let k=0;k<8;k++)o3.add(await ordem(2));
ok(o3.size===1&&[...o3][0]==='primeira|segunda|terceira|quarta','§11.4 com comentário do professor, as alternativas ficam na ordem original');
/* depois de responder: ME errada */
await tela(0);const wrong=await ev(()=>{const L=[...document.querySelectorAll('.qzotx')];const e=L.find(e=>e.textContent==='Vou à pé.');return e.closest('[data-act=qans]').dataset.id});
await ev(l=>qAns(l),wrong);await W(400);T=await txt();
ok(/Você errou\./.test(T),'§11.4 "Você errou." com o gabarito');
ok(/Por que está certa/.test(T)&&T.includes('Escola é feminina'),'§11.4 "Por que está certa" depois de responder');
ok(await ev(()=>{const e=[...document.querySelectorAll('.qzd .qzo')].find(e=>e.textContent.includes('Vou à pé.'));return !!e&&e.textContent.includes('Não há crase antes de palavra masculina')}),'§11.4 em ME a frase de alternativas_erradas aparece dentro da própria alternativa (acompanha a troca de letra)');
ok(/difícil/i.test(T),'§11.4 o nível aparece sozinho depois de responder');
/* CE errada: onde está o erro, o correto é com negrito */
await tela(1);await ev(()=>qAns('C'));await W(400);T=await txt();
ok(/Onde está o erro/.test(T)&&/O correto é/.test(T)&&T.indexOf('Onde está o erro')<T.indexOf('O correto é'),'§11.4 "Onde está o erro" e depois "O correto é"');
ok(await ev(()=>[...document.querySelectorAll('.qzd b, .qzd strong')].some(e=>e.textContent==='não ocorre'))&&!T.includes('**'),'§11.4 "O correto é" com o negrito renderizado, sem asteriscos');
/* comentário do professor */
await tela(2);await ev(()=>qAns('B'));await W(400);T=await txt();
ok(/Comentário do professor/.test(T)&&!T.includes('Primeira. b) Certa'),'§11.4 cartão "Comentário do professor", recolhido por padrão');
await ev(()=>{const e=[...document.querySelectorAll('.qzd summary, .qzd button')].find(e=>/Comentário do professor/.test(e.textContent));e&&e.click()});await W(300);
const CA=await ev(()=>{const e=[...document.querySelectorAll('.qzd .qzpft')].find(e=>e.textContent.includes('Primeira.'));return e?e.innerText:''});
ok(/a\) Errada\. Primeira\.\s*\n+\s*b\) Certa\./.test(CA)&&/\n+\s*Letra b\./.test(CA),'§11.4 aberto: cada análise de alternativa e o fecho começam numa linha nova');
/* sem gabarito */
await tela(3);await ev(()=>qAns('C'));await W(400);T=await txt();
ok(/Sem gabarito no arquivo\.\s*Você marcou Certo\. Informe o gabarito pela bandeira/.test(T)&&!/Você acertou|Você errou/.test(T),'§11.4 sem gabarito: resposta marcada, sem certo nem errado, com o aviso ("Você marcou Certo…")');
/* sem comentário */
await tela(4);await ev(()=>qAns('C'));await W(400);T=await txt();
ok(/Você acertou\./.test(T)&&!/Por que está certa|Onde está o erro|O correto é/.test(T),'§11.4 todos os comentários null: só o resultado');
/* enunciado longo sem texto base: dividido na tela */
await tela(5);const D=await ev(()=>({tb:(document.querySelector('.qztb')||{}).textContent||'',en:(document.querySelector('.qzen')||{}).textContent||''}));
ok(D.tb.startsWith('Texto da prova.')&&D.en.startsWith('Assinale a alternativa'),'§11.4 enunciado de 900+ letras sem texto base: o texto vai para o quadro e a pergunta fica embaixo');
ok(await ev(c=>qLoad(c).qs[5].en.startsWith('Texto da prova.'),cad2),'§11.4 o texto guardado não muda');
/* "Acertou da última vez" só depois de responder, numa segunda vez */
await tela(6);await ev(()=>qAns('C'));await W(300);await ev(()=>{ui.qz=null;render()});await W(200);
await tela(6);T=await txt();ok(!/Acertou da última vez/.test(T),'§11.4 "Acertou da última vez" não aparece antes de responder');
await ev(()=>qAns('C'));await W(400);T=await txt();ok(/Acertou da última vez/.test(T),'§11.4 depois de responder, "Acertou da última vez"');
await ev(()=>{ui.qz=null;render()});

if(errs.length){console.log('FALHA erros na página: '+errs.slice(0,3).join(' | '));bad++}
console.log(bad?`${bad} itens não batem com o guia`:'guia de questões: tudo confere');
await b.close();
