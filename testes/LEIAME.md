# Testes do Ciclo de Estudos

Testes automáticos que abrem o app num Chrome sem janela (puppeteer), fazem o que uma pessoa faria e conferem o resultado. Os dados em `dados/` são de exemplo; nenhum dado pessoal fica aqui.

## Preparar (uma vez)

```
cd testes
npm install
```

Precisa do Google Chrome instalado em `C:/Program Files/Google/Chrome/Application/chrome.exe`.

## Rodar

1. Na pasta do projeto, sirva o app: `python -m http.server 8765`
2. Na pasta `testes`, rode um grupo (ou os quatro em paralelo):

```
bash todos.sh 1   # simulação completa, varredura de telas, janelas
bash todos.sh 2   # revisões de bloco, foco, pausas, registro
bash todos.sh 3   # histórico, acertos, questões, setinhas, meta, alinhamento, sincronização (1 aparelho)
bash todos.sh 4   # sincronização com dois aparelhos (demora alguns minutos)
```

Cada linha sai `OK` ou `FALHA` com o motivo, na ordem de sempre, e a última é "N OK, N falhas". Prints e arquivos de saída vão para `saida/` (fora do git).

Cada bateria roda 3 testes ao mesmo tempo (`J=3`, o padrão; `J=1 bash todos.sh 3` volta a um por vez; a 4 é sempre um por vez). Rode as baterias uma depois da outra, não as quatro juntas. No fim, cada teste que falhou roda de novo sozinho: `OK nome (passou sozinho)` quer dizer que ele é sensível a tempo quando a máquina está carregada, não um erro do app; se falhar de novo, é falha de verdade. Nunca deixe duas rodadas abertas ao mesmo tempo: elas escrevem nos mesmos arquivos de saída.

## Outras ferramentas

- `bash rt.sh <nomes>`: roda só os testes da bateria com esses nomes (ex.: `bash rt.sh qrow leitura`), com os mesmos argumentos do `todos.sh`.
- `bash super.sh`: check completo (cerca de 2 horas): as 4 baterias, simreal ciclos/grupos com `RQ=1` e `SRV=1`, simqz, e de novo com uma cópia do backup mais recente (dados reais, que não saem da pasta `saida/`), simfoco, simzero REP, explorador e auditoria; escreve o resumo em `saida/super/`. Com `SEMPLANOS=1` pula a `simreal PLANOS=2`.
- `node lint/explorador.mjs dados/rico.json 300 1,2 saida/explorador`: ações aleatórias com regras de coerência a cada passo.
- `node lint/simreal.mjs <dados> saida/sim ciclos|grupos [dias] [largura]`: uso realista por semanas. Com `RQ=1`, liga a Revisão por questões: depois de cada estudo registra (com acertos), pula ou deixa para depois, revisa pendentes pelo Para hoje e, no fim, usa Adiantar; confere a regra e a numeração a cada sessão (não usar junto com `SRV=1`).
- `node lint/simqz.mjs <dados> [dias=14] [largura=390]`: Questões ao longo dos dias (cadernos, baterias, revisão por questões, simulado, caderno de erros, excluir, corrigir nas cópias). Desde 02/12, às vezes o simulado sai só com extraídas ou só com criadas (conferido), e a cada 6 dias (dia 5, 11…) o Ver questões: filtro, Copiar as marcadas e o Gabarito pelo Editar a questão aberto da lista (a última resposta é recalculada); o fim mostra "Ver questões visto". Desde 01/12, o caderno "Sim capítulos" (4 assuntos, 7 subassuntos, trechos `[[ ]]`) é conferido todo dia: Quantas entram com número sorteado (cobre min(n, assuntos), alterna os subassuntos, a linha de cobertura e o "pelo menos N" certos), Quantas resolver agora (o aviso e o Resolver pegam as mesmas) e o destaque sem colchetes na tela; no simulado, o aviso por disciplina bate com o montado. O fim mostra "cobertura e destaque vistos".
  `SRV=1` liga a revisão por sessões; `PLANOS=2` cria um 2º plano (o outro sistema de revisão) e alterna os planos a cada dia, conferindo que um não mexe no outro.
- `node lint/simfoco.mjs <dados> saida/foco ciclos|grupos [dias] [largura]`: o mesmo, tudo pelo modo foco.
- `node lint/deadcode.mjs ../index.html`, `deadcss.mjs`, `deadact.mjs`: código, classes e ações sem uso.
- `bash jornada.sh`: jornada do zero do **check final** (cerca de 1 hora): simzero `REP=1`, depois simqz sobre o estado final dele (`FROM=1`: o relógio começa no dia seguinte à última sessão; `IMPUI=1`: importa um caderno pela tela com os erros típicos do Gemini, acrescenta em dois blocos e, no fim, faz backup e volta), auditoria e explorador sobre o mesmo estado (`FKOFF`) e a cobertura; resumo em `saida/jornada/resumo.txt`.
- `node lint/cobertura.mjs ../index.html [pastas]`: lista as ações do app que nenhum teste chama pelo nome. Com pastas da auditoria (`tocados-*.json`) ou do registro de ações, separa as tocadas das nem tocadas; as que não têm caminho na tela ficam fora da conta (lista `SEMTELA`).
- `ACTLOG=<pasta>` (com qualquer teste ou bateria): anota cada ação tocada de verdade, para a cobertura. Ex.: `ACTLOG=saida/acts bash todos.sh 3`.
- `FKOFF=<ms>`: abre o app com o relógio adiantado (para testar sobre um estado com datas no futuro).
- `lint/acoes1.mjs` a `acoes5.mjs` (bateria 3): as ações que nenhum teste tocava (editar ciclo, revisões e rodadas, calendário e anotações, plano/registro/cronômetro, Questões e backup).
- `lint/dl.mjs`: os backups (e outros downloads) que os testes baixam vão para `saida/backups-teste`, e não para a pasta Downloads. O `lib.mjs` o importa, e o `todos.sh`, o `super.sh` e o `jornada.sh` o carregam pelo `NODE_OPTIONS`; para rodar à mão um teste que abre o navegador sozinho, use `NODE_OPTIONS="--import=./lint/dl.mjs" node lint/<teste>.mjs`.
- `lint/qzfor.mjs` (bateria 3, 390 e 1280; desde 02/12): filtro de origem (Todas · Extraídas · Criadas) no caderno (lista, número, Resolver tudo, ▶ do assunto; volta a Todas ao sair; some com uma origem só), no Montar simulado ("de N" e o simulado montado) e no caderno de erros; Ver questões (no lugar de Excluir questões e do Copiar JSON): filtro, Marcar todas só das que aparecem, trocar o filtro desmarca as escondidas, ícones de copiar (numeradas de 1) e excluir na linha do Marcar todas, tocar no texto abre Editar a questão por cima; no caderno de erros, o ícone de tirar (a original fica; Desfazer); campo Gabarito (fora do Resolver recalcula a última resposta; no Resolver, a da bateria); nível e Extraída/Criada só depois de responder, a origem só quando a bateria mistura as duas.
- `lint/qzerg.mjs` (bateria 3, 390 e 1280; desde 06/12): caderno de erros por disciplina: uma linha em cada disciplina (mesmo vazia; nos Avulsos só com caderno avulso), o erro vai para a disciplina do caderno de origem, Tópico direto e filtros de outra disciplina ignorados, bateria não entregue, Desempenho e Zerar respostas só da disciplina; Montar simulado com Só do caderno de erros e a escolha de cadernos avulsos; consolidação sem "Do caderno de erros". O `qzerr.mjs` foi ajustado (linha na disciplina). simqz: a conferência diária do caderno de erros olha a linha de cada disciplina (topo, sem lixeira, o número certo, a soma) e a bateria vista por uma disciplina; o simulado às vezes liga Só do caderno de erros e desmarca um caderno avulso (conferido). Fotos: `lint/fotos-erg.mjs` (saida/erg-*).
- `lint/qzbl.mjs` (bateria 3, 320 e 1280; desde 06/12): blocos da aba Questões que abrem e fecham: sem escolha, só o da disciplina da vez; nome e setinha abrem e fecham; + Caderno (e + Simulado) no cabeçalho, com o bloco fechado, sem abrir o bloco; a escolha lembrada depois de recarregar; lista inteira do mais novo ao mais antigo (desempate pela ordem de criação); contagem sem pedaço quebrado. Os outros testes abrem a página com todos os blocos abertos (`open({qzall:true})`, o padrão do lib.mjs, grava `ciclo-qzo` = `{"*":1}`); este e o `fotos-qzbl.mjs` usam `qzall:false`.
- `lint/qzdxic.mjs` (bateria 3, 320 e 1280; desde 06/12): Ver questões, ícones na linha do Marcar todas: sem marcadas, nenhum; com marcadas, copiar e excluir com o nome dizendo quantas; com todas, lixeira vermelha que exclui o caderno junto e o aviso logo abaixo; no caderno de erros, copiar e tirar (tirar nunca fica vermelho); a linha não quebra "Marcar todas" nem a contagem por dentro, caixa e ícones na primeira linha; copiar e tirar funcionam. Fotos: `fotos-qdxic.mjs`.
- `lint/fotos-qor.mjs [larguras=390,320,1280]`: fotos dessas telas em `saida/qor-*`.
- `lint/qzbusca.mjs` (bateria 3, 390 e 1280): Ver questões (antes Excluir questões) com Marcar todas (traço quando só algumas) e Shift+clique; Ctrl+F no bloco do Novo caderno (contagem, Enter/Shift+Enter, Esc, marca amarela alinhada); comentário do professor com uma linha por alternativa, sem mudar o texto guardado.
- `lint/qzdestaque.mjs` (bateria 3, 390 e 1280): trecho destacado `[[trecho]]` (formato 1.2.4). Importador: a marca errada (aberta sem fechar, `]]` sem `[[`, vazia, espaço logo dentro, uma dentro da outra, colchete solto como `[[um],[outro]]`) deixa a questão de fora dizendo o campo; um `[…]` inteiro dentro da marca pode; um `],[` dentro do texto não é mais trocado por vírgula (a junção de blocos colados só age quando o JSON não lê); a que fala em termo destacado sem marca entra com aviso. Tela: sublinhado e negrito no texto base, enunciado e alternativa (também embaralhada), sem colchetes e com o texto original; palavra repetida e numerados. Listas sem colchetes; Editar a questão barra a marca errada; Copiar JSON leva as marcas; repetida com ou sem a marca. `FOTOS=1` grava `saida/destaque-*`.
- `lint/qzlongo.mjs` (bateria 3, 390 e 1280): enunciado longo com o texto dentro (900+ letras, sem texto base): na tela, o texto vai para o quadro do texto base e a pergunta fica embaixo, dividindo na primeira frase que abre a pergunta ("Assinale", "Em “"…) com 500+ letras antes e até 600 depois; o texto guardado não muda; caso concreto sem ponto de divisão e questão com texto base ficam como estão. `FOTOS=1` grava `saida/longo-*`.
- `lint/qzalinha.mjs` (bateria 3, 390 sem zoom e 1100 com zoom 1,5): Ctrl+F no bloco do Novo caderno com linhas longas (texto_base com 
- `lint/qzcobre.mjs` (bateria 3, 390 e 1280): sorteios com rodízio de assuntos e, dentro de cada assunto, de subassuntos ("assunto - subassunto"; na tela, desde 02/12, "assuntos" e "subassuntos"): Quantas entram nas revisões (qBal), Quantas resolver agora (rvqPick, com a prioridade erradas → nunca feitas → acertadas) e Montar simulado (qSimPick, com semente da janela). Linha de cobertura nos três: assunto de fora em vermelho com os nomes e "pelo menos N"; todos os assuntos com parte dos subassuntos ("pelo menos N" exato, pelo próprio sorteio); tudo coberto. Confere que o Resolver e o Montar pegam as mesmas que o aviso mostrou. `FOTOS=1` grava `saida/cobre-*`.
- `lint/qzgrade.mjs` (bateria 3, 390 e 1280): Resolver com mais de 80 questões: a tira vira barra; tocar nela abre a grade dos números (cor de cada resposta, a atual contornada, já rolada até ela); tocar num número vai à questão e fecha; tocar de novo na barra fecha; com até 80, continuam os traços. `FOTOS=1` grava `saida/grade-*`.
- `lint/rqpainel.mjs` (bateria 3, 1280 e 390): no painel do Ciclo, antes de Iniciar, a revisão por questões que cai na sessão que vai começar mostra "Revisar com questões". A marca de Reiniciar meta (`S.reopen`) só vale se o registro a que aponta ainda existe (`roOf`): apontando para um registro excluído, o botão aparece e o próximo registro é uma sessão nova; válida, o próximo registro continua a mesma sessão e não há botão.
): a marca amarela fica na linha certa, medida com um clone da própria caixa; também depois de esticar a caixa e de estreitar a janela (a camada se refaz). Lista do caderno: todas as questões, sem Mostrar mais (desde 02/12), no grupo aberto e no caderno de um assunto só; o pgCut das outras listas troca ":" por "_" na chave (o clique cortava no ":").
