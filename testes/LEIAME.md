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
  `SRV=1` liga a revisão por sessões; `PLANOS=2` cria um 2º plano (o outro sistema de revisão) e alterna os planos a cada dia, conferindo que um não mexe no outro.
- `node lint/simfoco.mjs <dados> saida/foco ciclos|grupos [dias] [largura]`: o mesmo, tudo pelo modo foco.
- `node lint/deadcode.mjs ../index.html`, `deadcss.mjs`, `deadact.mjs`: código, classes e ações sem uso.
- `bash jornada.sh`: jornada do zero do **check final** (cerca de 1 hora): simzero `REP=1`, depois simqz sobre o estado final dele (`FROM=1`: o relógio começa no dia seguinte à última sessão; `IMPUI=1`: importa um caderno pela tela com os erros típicos do Gemini, acrescenta em dois blocos e, no fim, faz backup e volta), auditoria e explorador sobre o mesmo estado (`FKOFF`) e a cobertura; resumo em `saida/jornada/resumo.txt`.
- `node lint/cobertura.mjs ../index.html [pastas]`: lista as ações do app que nenhum teste chama pelo nome. Com pastas da auditoria (`tocados-*.json`) ou do registro de ações, separa as tocadas das nem tocadas; as que não têm caminho na tela ficam fora da conta (lista `SEMTELA`).
- `ACTLOG=<pasta>` (com qualquer teste ou bateria): anota cada ação tocada de verdade, para a cobertura. Ex.: `ACTLOG=saida/acts bash todos.sh 3`.
- `FKOFF=<ms>`: abre o app com o relógio adiantado (para testar sobre um estado com datas no futuro).
- `lint/acoes1.mjs` a `acoes5.mjs` (bateria 3): as ações que nenhum teste tocava (editar ciclo, revisões e rodadas, calendário e anotações, plano/registro/cronômetro, Questões e backup).
- `lint/dl.mjs`: os backups (e outros downloads) que os testes baixam vão para `saida/backups-teste`, e não para a pasta Downloads. O `lib.mjs` o importa, e o `todos.sh`, o `super.sh` e o `jornada.sh` o carregam pelo `NODE_OPTIONS`; para rodar à mão um teste que abre o navegador sozinho, use `NODE_OPTIONS="--import=./lint/dl.mjs" node lint/<teste>.mjs`.
- `lint/qzbusca.mjs` (bateria 3, 390 e 1280): Excluir questões com Marcar todas (traço quando só algumas) e Shift+clique; Ctrl+F no bloco do Novo caderno (contagem, Enter/Shift+Enter, Esc, marca amarela alinhada); comentário do professor com uma linha por alternativa, sem mudar o texto guardado.
