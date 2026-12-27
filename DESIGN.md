---
name: Ciclo de Estudos
description: O ciclo de estudos lido como o edital verticalizado do concurseiro, uma tabela densa e escaneável.
colors:
  primary: "#00687A"
  on-primary: "#FFFFFF"
  rail-hover: "#0B7586"
  rail-muted: "#D3EBF0"
  highlighter: "#E4F87A"
  on-highlighter: "#2A3300"
  page-ground: "#F4F6F7"
  card: "#FFFFFF"
  band-low: "#F8FAFA"
  band-high: "#EBF0F1"
  track: "#E2E8EA"
  rule: "#DCE2E4"
  tonal-wash: "#E1EDF0"
  on-tonal-wash: "#173840"
  ink: "#15191B"
  muted: "#4E585C"
  field-outline: "#6F797C"
  error: "#BA1A1A"
  success: "#1B6D2F"
  subject-1: "#5B6CF0"
  subject-2: "#E5484D"
  subject-3: "#22A06B"
  subject-4: "#F0A43A"
  subject-5: "#8B5CF6"
  subject-6: "#1FB6C9"
  subject-7: "#E8559E"
  subject-8: "#A0562A"
  subject-9: "#8FC33A"
  subject-10: "#5F6B8A"
  subject-11: "#EE7A3A"
  subject-12: "#1D8F86"
typography:
  timer-display:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(3.4rem, 17vw, 7.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  panel-clock:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "4rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: "2.5rem"
    letterSpacing: "-0.01em"
  panel-subject:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  figure:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    fontFeature: "tnum"
  body:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.01em"
  table-row:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    fontFeature: "tnum"
  table-head:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.06em"
  label:
    fontFamily: "Source Sans 3, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
rounded:
  mark: "4px"
  control: "8px"
  card: "10px"
  round: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "20px"
  xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    padding: "8px 24px"
    height: "40px"
  button-primary-panel:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    height: "52px"
    width: "100%"
  button-tonal:
    backgroundColor: "{colors.tonal-wash}"
    textColor: "{colors.on-tonal-wash}"
    rounded: "{rounded.control}"
    padding: "6px 16px"
    height: "32px"
  segmented:
    backgroundColor: "{colors.track}"
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  segmented-on:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "40px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px"
  table-head-band:
    backgroundColor: "{colors.band-high}"
    textColor: "{colors.muted}"
    typography: "{typography.table-head}"
    height: "44px"
  table-row:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.table-row}"
    height: "52px"
  table-row-current:
    backgroundColor: "{colors.highlighter}"
    textColor: "{colors.on-highlighter}"
  tag:
    backgroundColor: "{colors.track}"
    textColor: "{colors.on-tonal-wash}"
    rounded: "{rounded.mark}"
    padding: "2px 7px"
  nav-rail:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    width: "240px"
  nav-item:
    textColor: "{colors.rail-muted}"
    rounded: "{rounded.control}"
    height: "56px"
  session-panel:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    width: "340px"
    padding: "32px 28px"
---

# Design System: Ciclo de Estudos

## Overview

**Creative North Star: "O Edital Verticalizado"**

O app se lê como a planilha que o concurseiro monta do edital: disciplinas e tópicos numa tabela branca, densa e escaneável. Não há painel de cartões de mesmo peso; a tela principal é uma tabela, e o resto do app (Revisão, Questões, Histórico, Estatísticas) repete a mesma gramática: faixa de cabeçalho em caixa alta, linhas de 52px separadas por fio de 1px, números tabulares alinhados.

A cor é economizada. O ciano do logo domina só a moldura (o menu lateral inteiro, ou a barra de cima e a de baixo no celular) e aparece dentro da página apenas onde há ação ou confirmação: o botão primário e a aba segmentada ativa. O marca-texto limão existe para uma única coisa, a linha da disciplina da vez. As cores das disciplinas ficam presas em quadradinhos de 10px e na barra de progresso.

A página é plana: chão cinza frio, papel branco com fio fino, sem sombras. O tema claro é o padrão; o escuro continua como opção.

**Key Characteristics:**
- Uma tabela por tela, com cabeçalho em faixa e linhas de altura fixa.
- Ciano só na moldura e na ação; limão só na linha da vez.
- Fios de 1px no lugar de sombras e de fundos coloridos.
- Algarismos tabulares em todo tempo, meta, acerto e data.
- Cantos discretos: 8px nos controles, 10px nos cartões, 4px nas peças miúdas.

## Colors

Paleta fria e quase monocromática (cinza, branco, tinta), com um ciano de marca e um único acento limão de marca-texto.

### Primary
- **Ciano do Logo** (primary): fundo do menu lateral e das barras do celular, botão primário (Iniciar, Salvar), aba segmentada ativa, foco dos campos e links de texto. Sobre ele, texto branco (on-primary).
- **Ciano de Passagem** (rail-hover): superfície elevada dentro do menu ciano.
- **Névoa do Menu** (rail-muted): rótulos inativos do menu sobre o ciano.

### Secondary
- **Marca-texto Limão** (highlighter): fundo da linha da disciplina da vez na tabela do Ciclo; texto em on-highlighter. No tema escuro vira um oliva escuro com texto claro.

### Tertiary
- **Cores das Disciplinas** (subject-1 a subject-12): doze matizes atribuídos às disciplinas. Aparecem só como quadradinho de 10px ao lado do nome e no preenchimento da barra de progresso.

### Neutral
- **Chão Cinza Frio** (page-ground): fundo da página.
- **Papel** (card): tabelas, cartões, painel da sessão.
- **Faixa Clara** (band-low): faixa do dia no Histórico e faixa da disciplina em Questões.
- **Faixa de Cabeçalho** (band-high): cabeçalho das tabelas (Ciclo, Revisão, Estatísticas); também o fundo dos pop-ups.
- **Trilho** (track): fundo das barras de progresso, das etiquetas e das abas segmentadas inativas.
- **Fio** (rule): toda borda de cartão e todo separador de linha.
- **Lavado Tonal** (tonal-wash / on-tonal-wash): botão secundário e item ativo de navegação fora do menu ciano.
- **Tinta** (ink): texto principal e números.
- **Tinta Apagada** (muted): rótulos, cabeçalhos de coluna, texto de apoio.
- **Contorno de Campo** (field-outline): borda dos campos em repouso.
- **Atraso** (error): revisão atrasada (link "atrasada"), erros.
- **Feito** (success): placar de acertos.

### Named Rules
**The Uma Linha Grifada Rule.** O limão marca só a linha da disciplina da vez. Nada mais na tela usa o marca-texto: nem destaque, nem botão, nem aviso.

**The Ciano na Moldura Rule.** Dentro da página o ciano aparece apenas em ação ou confirmação (botão primário, aba ativa, revisão feita, link). Fundos de cartão nunca são ciano.

**The Cor da Disciplina Presa Rule.** A cor de uma disciplina nunca pinta texto, fundo de linha ou cartão; fica no quadradinho e na barra.

## Typography

**Display Font:** Source Sans 3 (com system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Source Sans 3
**Label/Mono Font:** Source Sans 3 com algarismos tabulares

**Character:** Uma família só, de leitura de planilha: pesos fortes (700 a 800) para nomes e números, 400 para o corpo, e caixa alta espaçada apenas nos cabeçalhos de tabela.

### Hierarchy
- **Timer Display** (800, clamp(3.4rem, 17vw, 7.5rem), 1): relógio do modo foco.
- **Panel Clock** (700, 4rem, 1, -0.03em): relógio do painel da sessão.
- **Headline** (800, 2rem, 2.5rem): título da página (nome do plano + ciclo).
- **Panel Subject** (800, 1.75rem, 1.15): nome da disciplina da vez no painel; 1.5rem no celular, 1.4rem no painel de 300px.
- **Figure** (700, 1.5rem, tabular): os números Hoje, Ciclo e Total no canto do cabeçalho; os quatro números das Estatísticas usam 1.75rem.
- **Body** (400, 15px, 1.5, 0.01em): texto corrido.
- **Table Row** (400, 0.9375rem, tabular): linhas de tabela; nome da disciplina em 700.
- **Table Head** (700, 0.75rem, 0.06em, caixa alta): faixas de cabeçalho e rótulos dos números das Estatísticas.
- **Label** (600, 0.875rem): botões, abas, rótulos de apoio.

### Named Rules
**The Algarismo Tabular Rule.** Todo tempo, meta, acerto, data e contagem usa algarismos tabulares, para que as colunas alinhem.

**The Nome Nunca Quebra Rule.** O nome de uma disciplina nunca quebra de linha, em nenhuma tela, janela ou lista: fica numa linha só, cortado com reticências, e o nome inteiro vai no title.

**The Sem Palavra Órfã Rule.** Nenhum texto termina com uma palavra sozinha na última linha (text-wrap: pretty no corpo; em colunas estreitas, dar mais largura ao texto).

**The Primeira Linha Rule.** Quando um texto ocupa duas linhas, o que fica ao lado dele (quadradinho, data, ícone, botão, etiqueta) se alinha com a primeira linha, não com o meio.

**The Caixa Alta é Cabeçalho Rule.** Caixa alta espaçada é reservada a cabeçalho de coluna e de seção curta dentro de tabela ou painel; nunca a texto corrido nem a título de página.

## Layout

Modelo de app com moldura: menu lateral ciano fixo à esquerda (240px expandido, com rótulos; recolhível a 80px pelo botão ao lado do logo ou por Ctrl+\, sem abrir ao passar o mouse, e a escolha fica guardada no aparelho) a partir de 861px; abaixo disso, barra de cima e barra de navegação de baixo, ambas ciano.

Na aba Ciclo, no computador (a partir de 1121px), a tabela ocupa o centro e o painel da sessão fica fixo na borda direita, de cima a baixo: 300px até 1359px e 340px acima disso. De 1360px em diante o app ocupa a tela toda (menu na borda esquerda); acima de 1800px tabela e painel se centralizam juntos (1456px) no espaço à direita do menu. Abaixo de 1121px o painel empilha em cima da tabela; entre 700px e 1120px ele se divide em duas colunas (sessão | revisão de hoje). As outras abas centralizam o conteúdo em até 1180px à direita do menu; Configurações fica numa coluna de leitura de 760px. Em tela muito larga (a partir de 1900px, como um monitor 4K em 150%), a aba Questões se divide em duas colunas (até 1660px): a lista dos cadernos à esquerda (`.qzside`, 460–580px, fixa ao rolar e com rolagem própria) e o caderno aberto à direita (`.qzmain`, sem a seta de voltar); o caderno aberto fica com fundo tonal na lista (`.qzon`, aria-current) e, sem caderno, a direita mostra um aviso (`.qzpick`). Abaixo de 1900px, abrir um caderno troca a tela, como antes. Não esticar listas e tabelas até a borda: o espaço a mais vira coluna lado a lado, não linha mais longa.

As tabelas respondem ao próprio contêiner, não à janela: no Ciclo some primeiro o Progresso (até 780px de tabela), depois Meta e Última (até 640px); as colunas de revisão ficam. Abaixo de 700px de tela a linha vira lista compacta (número, nome, feito, ações) sem cabeçalho. Revisão e Histórico só viram tabela com 720px e 660px de contêiner.

Itens do mesmo tipo ficam na mesma coluna de uma linha para a outra (etiquetas de acertos, ícones de editar e excluir, botões Iniciar e Registrar), e ações ficam junto do conteúdo, não empurradas para a borda do cartão.

Ritmo: linhas de 52px, cabeçalhos de 44px (40px nas faixas), padding de cartão de 20px, painel com 32px 28px, intervalo de 16px entre blocos. No celular a sessão da vez vem primeiro, depois o que revisar, depois a faixa do ciclo.

## Elevation & Depth

A página é plana. Cartões, tabelas e o painel têm sombra nenhuma; a separação vem do fio de 1px (rule) sobre o chão cinza e das faixas tonais (band-low, band-high). Só o que flutua sobre a página tem sombra: pop-ups, menus e painéis de baixo.

### Shadow Vocabulary
- **Flutuante** (`box-shadow: 0 1px 3px rgba(0,0,0,.3), 0 4px 8px 3px rgba(0,0,0,.15)`): pop-ups e painéis sobre a página.

### Named Rules
**The Fio no Lugar da Sombra Rule.** Nada que mora na página ganha sombra; profundidade é fio de 1px ou faixa tonal.

## Shapes

Cantos pequenos e sóbrios, em três degraus por tamanho de peça: 4px nas peças miúdas (etiquetas, placar de acertos, quadradinho da disciplina, barras de progresso da tabela, grifo do nome), 8px em todo controle (botões, abas segmentadas, itens do menu, busca, filtro, campos) e 10px nos cartões, tabelas e pop-ups. Botões só de ícone continuam redondos e o interruptor continua pílula. O painel fixo da direita não tem canto: é uma coluna presa à borda com fio à esquerda.

## Components

### Buttons
- **Shape:** cantos de 8px em todos.
- **Primary:** ciano com texto branco, 40px de altura, 8px 24px. No painel da sessão, Iniciar ocupa a largura toda com 52px, 1rem, 700.
- **Hover / Focus:** o fundo clareia com 8% de branco; foco por contorno ciano.
- **Tonal:** lavado tonal com texto escuro, versão pequena de 32px (ex.: "Editar ciclo").
- **Link de texto:** ciano, 600, sem fundo; no hover ganha sublinhado (deslocamento 3px), nunca pílula. No painel, os links da revisão vão em tinta, e "atrasada" em vermelho.
- **Ícone:** botão redondo, cor apagada.
- **Ação que apaga (rara):** link vermelho no pé da janela, depois dos botões, separado por uma linha fina, com uma frase cinza dizendo o que sai (ex.: Excluir questão). Quando apaga mais do que parece (a última questão leva o caderno; todas marcadas), o botão vira tonal vermelho e a confirmação aparece ali mesmo, sem outra janela. Sempre com Desfazer no aviso. Opção de alcance ("Excluir lá também") é caixa de marcar, desmarcada.

### Janela de ajuda (ⓘ)
- **Onde fica:** toda explicação mora no ⓘ (desde 06/12), nunca dentro da janela nem como frase cinza embaixo do nome de uma chave. Na janela, o ⓘ fica no cabeçalho, entre o título e o X (`.mhinfo`); no cartão, no canto de cima (`.hasinfo`); numa seção, ao lado do título (`infoBtnI`). Ficam na tela os avisos de situação e de consequência, formatos de campo, resumos do que está ajustado, unidades ao lado dos números e textos de tela vazia.
- **Largura:** até 640px no computador (texto em até 72ch); no celular, painel que sobe de baixo.
- **Abertura:** a primeira frase em 1.0625rem, tinta.
- **Títulos de seção:** 700, 1rem, tinta, em caixa normal; 20px acima e 6px abaixo. Ordem: Como funciona → seções próprias → Bom saber.
- **Corpo e listas:** 15px, 1.5; marcador da lista em cor apagada; nota final (ex.: "vão para a sua conta e para o backup") em cor apagada.
- **Negrito:** só para nomes de botão e de tela, como aparecem no app.

### Chips
- **Etiquetas e placar de acertos:** 0.75rem, cantos de 4px; etiqueta sobre o trilho, placar em verde a 12%.
- **Aba segmentada:** 40px, trilho com texto apagado; ativa em ciano com texto branco; 8px.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** papel branco sobre o chão cinza.
- **Shadow Strategy:** nenhuma (ver Elevation & Depth).
- **Border:** fio de 1px.
- **Internal Padding:** 20px; tabelas internas sangram até a borda (margem de -20px).

### Inputs / Fields
- **Style:** fundo transparente, contorno de 1px (field-outline), 8px, 40px de altura.
- **Focus:** contorno ciano com reforço interno de 1px; hover escurece o contorno para tinta.

### Navigation
- **Menu lateral:** coluna ciano de 240px com logo e nome no topo; itens de 56px, ícone de 20px e rótulo, cantos de 8px, rótulos em névoa; ativo com véu branco de 18% e texto branco. Recolhido (80px) mostra só ícones, com o nome no title; o botão de recolher fica menor e mais apagado.
- **Celular:** barra de cima e barra de baixo no mesmo ciano.

### Tabela do Ciclo (assinatura)
Colunas: #, Disciplina, Meta, Feito, Progresso, Última (data da última sessão daquela posição), ações. Cabeçalho em faixa band-high de 44px; linhas de 52px com fio entre elas. Uma linha por disciplina, sem sub-linhas de tópico: o que foi estudado fica no "Revise antes de começar" do painel, no registro (olho) e no Histórico; as revisões por tópico ficam na aba Revisão e em "Revisão de hoje". A linha da vez fica inteira em marca-texto limão.

### Painel da sessão
Linha de situação em caixa alta pequena (Agora · 2 de 7, Estudando agora, Estudo em pausa), nome da disciplina em 1.75rem/800 com o quadradinho da cor dela, o bloco "Revise antes de começar" entre fios (título em caixa alta pequena, como "Revisão de hoje", até 2 tópicos e "Mostrar mais"), relógio em 4rem com "de [meta]" ao lado, Iniciar largo, a disciplina seguinte ("Depois:") com seu quadradinho, e a seção "Revisão de hoje" separada por fio, com até duas revisões de tópico e um "+ N". Os cartões de trabalho (marcar o que revisou ou anotar acertos: revisão por sessões, ciclo de revisão e consolidação) ficam acima da tabela, na largura toda; no painel fica só o que fazer agora.

### Números do cabeçalho
Hoje, Ciclo e Total no canto superior direito do título: rótulo apagado em 500 sobre o número em 1.5rem/700 tabular, sem caixa e sem fundo, 28px entre eles.

### Janelas
- **Cabem na tela:** nenhuma janela passa da altura da tela; o conteúdo rola por dentro, e o título fica fixo no alto enquanto os botões rolam junto.
- **Celular:** até 600px toda janela é um painel que sobe de baixo, de ponta a ponta, com alça e arrastar para fechar (só as boas-vindas e o modo foco ficam de fora).
- **Uma dentro da outra:** janela aberta a partir de outra tem seta ← no título e Cancelar ao lado de Salvar, e volta para a anterior; X, Esc, toque fora e arrastar fecham tudo. Trocar de uma janela para outra não anima.
- **Listas de escolha:** abrem em lista própria, mais larga que o campo quando o nome pede, com o nome numa linha só.

### Listas longas
Toda lista que cresce mostra 6 itens e um "Mostrar mais N" (e "Mostrar menos"), no celular e no computador. A exceção é a lista com caixinha de marcar, que mostra tudo: não dá para marcar o que não se vê.

### Linhas do registro
Cada tópico registrado tem linhas de **Videoaula** (ícone de câmera), **Leitura** (ícone de livro, com as páginas "p. 12–30" ao lado do título) e **Questões** (ícone de questões e o assunto no topo, como a videoaula; ao abrir, onde e os acertos de total, com a porcentagem; fechada, "7 de 10" ao lado do assunto). Os ícones ficam no começo da linha, em tinta apagada; os botões "Videoaula +", "Leitura +" e "Questões +" cabem numa linha só até em 320px.

### Blocos de abrir e fechar
- **Cabeçalho:** a linha inteira abre e fecha; título e contagem à esquerda ("Em revisão (10)"), setinha **cinza na ponta direita**, nunca colada no título. Aberto, um fio de 1px separa o cabeçalho da lista.
- **De que lado fica a setinha:** num cartão ou numa seção sozinha (Concluídas, Em revisão, os grupos das Revisões futuras, Rodadas), na ponta direita. Numa lista de linhas (tabelas da Revisão › Hoje e Tópicos, árvore do Histórico › Ciclos, blocos, linhas de aula no registro), na primeira coluna, à esquerda: o conteúdo abre recuado embaixo dela e a direita é dos botões.
- **Ações raras** (Adiantar revisões, Recomeçar contagem) saem do cabeçalho e vão para o pé da lista aberta, como links com o nome inteiro, alinhados à margem, depois de um fio. A ação principal (Iniciar, Registrar) fica visível logo abaixo do título, com a explicação.

### Tabela da Revisão › Hoje
Toda linha põe cada informação na sua coluna, numa linha só: o tipo de revisão em Tópico ("Revisão por questões"), a disciplina em Disciplina · Estudo, o tamanho em Revisão ("1 sessão", "2 itens") e a situação em Situação ("hoje" ou "atrasada" em vermelho). No celular, sem colunas, a disciplina e o botão ficam na primeira linha e o texto corrido desce para a de baixo, na largura toda.

### Pontos separadores
Texto em pedaços separados por " · " nunca deixa um ponto sozinho no fim ou no começo da linha: cada pedaço quebra inteiro e o ponto só aparece entre dois pedaços da mesma linha. Vale no app inteiro, sozinho (sepFix depois de cada render), e não mexe em botões, campos, links, etiquetas e pílulas, nomes com reticências nem textos de uma linha só por desenho. Pedaços que precisam ficar juntos ("1 sessão · atrasada") vão num mesmo pedaço.

### Etiquetas de situação
Nas marcas de revisão, só o que pede ação se destaca: "atrasada" em tom de alerta mais firme (24%, 600). As futuras ("2ª · sessão 6"), pulada e feita continuam pílulas neutras.

### Avisos
O aviso de baixo (ação concluída, Desfazer, Revisar) usa a largura do próprio texto, até a largura da tela menos 32px; o texto quebra em no máximo duas linhas e o botão nunca quebra.

### Linha de cobertura
Logo embaixo do número que escolhe quantas questões entram (Quantas entram, Quantas resolver agora, Montar simulado), uma frase só, no tamanho do texto de apoio: cinza quando cobre todos os assuntos ("Cobre os 4 assuntos e 6 dos 7 subassuntos."), vermelha quando algum assunto fica de fora, com até três nomes e "e mais N". Informa; não bloqueia o Salvar.

### Trecho destacado
O trecho marcado no texto da questão (`[[ ]]`) aparece sublinhado e em negrito, na cor do texto ao redor, nunca em cor de destaque nem marca-texto (a Uma Linha Grifada continua só na tabela do Ciclo).

### Filtro de origem
Quando há questões extraídas e criadas juntas, uma escolha "Todas · Extraídas · Criadas" (os mesmos botões de escolha das janelas), sempre começando em Todas: no caderno, na linha do Resolver tudo (no celular, desce para a linha de baixo, sem contagem nos botões; o número ao lado do Resolver acompanha); no Montar simulado, como a linha "Origem"; no Ver questões, acima da lista; no caderno de erros, como mais um filtro de lista. Com uma origem só, nada aparece.

### Filtro de aula
Quando as questões trazem a aula e há 2 ou mais (contando "Sem aula"), um campo de lista (selField, "Todas as aulas" e um item por aula com quantas questões, em ordem numérica): no caderno, na linha do Resolver tudo, antes da origem; no Ver questões, entre o assunto e a origem; no caderno de erros, o primeiro dos filtros. Não aparece no simulado nem com disciplinas misturadas. O campo fechado mostra sempre o nome curto (o que vem antes do " - ", se tiver número: "Aula 04"); no computador (acima de 860px), a lista aberta traz o nome completo, mais larga que o campo (até 460px), e o mouse sobre o campo fechado também. No celular, só o curto. Nome longo quebra em linhas na lista aberta. Combinação sem questões: "Nenhuma questão com estes filtros." no lugar do Resolver, com os filtros no lugar. A lista e os grupos do caderno nunca mostram a aula.

### Ver questões
A lista do caderno no Editar caderno. Cada linha tem a caixa de marcar com o número (área própria) e o texto como botão, que abre Editar a questão por cima; a linha cinza traz o assunto e, em Todas, a origem, em pedaços `.tdsep` (o texto está dentro de um botão, onde o sepFix não entra): sem espaço, a origem desce inteira e o ponto some; o assunto longo quebra por dentro, com as linhas alinhadas. Sem pé: com pelo menos uma marcada, a linha do "Marcar todas" ganha, à direita, os ícones de copiar e excluir (no caderno de erros e no simulado, o de tirar, um círculo com um traço), botões .x de 44px com o nome no title e no aria-label ("Excluir as 2 marcadas", "Tirar a marcada do caderno de erros"); sem marca, nenhum ícone. Com todas marcadas, a lixeira fica vermelha ("Excluir as 8 marcadas e o caderno") e o aviso fica logo abaixo da linha. "Marcar todas" e a contagem são pedaços que não quebram: sem espaço, a contagem desce inteira para baixo do "Marcar todas"; a caixa e os ícones ficam na primeira linha. Marcar todas marca só o que aparece; trocar o filtro desmarca o que sai da vista.
No alto, a faixa fixa (`.qdxhd`): a linha de filtros, o Marcar todas e a contagem ficam presos logo abaixo do título enquanto a lista rola (top vem de --chh, a altura do título medida no dlgPad), com o fundo da janela e a linha do Marcar todas como fio de baixo; trocar assunto ou origem volta a lista para o começo. A linha de filtros (`.qdxf`): o campo Assunto (o mesmo selField das janelas, "Todos os assuntos" e um item por grupo do caderno, com quantas questões, na ordem dos grupos), só com 2 ou mais assuntos; ao lado, a escolha de origem; no celular, um embaixo do outro. A janela tem até 720px no computador (as outras janelas de questões, 520px), para o enunciado caber quase sempre numa linha.

### O que a questão é, depois de responder
No Resolver, a linha cinza de cima mostra só o assunto antes da resposta. Depois, mostra também o nível (com maiúscula) e, quando a bateria mistura as duas, "Extraída" ou "Criada", separados por " · "; por último, a aula com o nome completo (no celular, numa linha própria, sem o ponto). Nada disso aparece antes, para não influenciar a leitura.

### Gabarito em Editar a questão
Logo depois das alternativas, os botões de escolha com as letras da tela (Certo · Errado, ou A–E na ordem em que aparecem); corrigido por você, uma frase cinza diz o que o arquivo trazia.

### Figuras nas questões
No texto, a figura fica num quadro branco (também no modo escuro), com cantos de 12px, no tamanho dela ou na largura da coluna; tocar amplia (tela inteira branca; tocar de novo aumenta mais). Na alternativa, tocar na figura marca a resposta e a lupa (44px), fora do cartão, amplia. Até 56×56, a figura é um ícone na linha do texto. O lugar dela é reservado antes de carregar. Se não carregar, o aviso com "Tentar de novo" fica acima das alternativas e a questão não aceita resposta. Nas listas, aparece "[figura]".

### Tira de progresso do Resolver
Até 80 questões, um traço por questão, na cor da resposta, e cada traço leva à questão. Com mais, uma barra fina; tocar nela abre logo abaixo a grade dos números (botões de 36px de altura, cor da resposta em fundo claro, a atual contornada e em negrito), com altura limitada e rolagem por dentro, aberta já na atual.

### Blocos da aba Questões
Um bloco por disciplina (e os Avulsos), de abrir e fechar: o cabeçalho é a linha inteira (fundo da seção), com a bolinha, o nome, o acerto e a contagem em pedaços ("3 cadernos · 15 questões"; no celular, embaixo do nome) como um botão só; à direita, **+ Caderno** (e + Simulado nos Avulsos, um embaixo do outro no celular), que não abre o bloco, e a setinha cinza na ponta. Aberto, uma linha separa o cabeçalho da lista. A lista vem inteira, sem Mostrar mais (exceção à regra dos 6), do caderno mais novo ao mais antigo. Sem escolha, só o bloco da disciplina da vez vem aberto; a escolha fica lembrada no aparelho.

### Linha do caderno de erros
Primeira linha da lista de cada disciplina, sempre, mesmo vazia ("nenhuma questão"): o ícone do marcador fica pendurado na margem da esquerda, para o nome alinhar com os outros cadernos; à direita, o lápis na coluna dos lápis e um espaço vazio no lugar da lixeira, para os ícones ficarem em coluna. Aberto, o caderno mostra na linha de cima a bolinha e o nome da disciplina.

### Grupos marcáveis do caderno
Com 2 ou mais grupos na lista do caderno, cada cabeçalho de grupo começa com uma caixa de marcar (área de toque de 32×44, pendurada um pouco na margem para o nome alinhar com o título da seção), na linha do nome; depois vêm o nome, a contagem, a setinha e o ▶. A contagem mostra as certas (✓, cor do acerto) e as erradas (✗, vermelho) da última vez, cada uma só quando há: "4 · 1 ✓ · 1 ✗". Com algum marcado, o botão do alto vira **Resolver os marcados** e o número ao lado e o Só as erradas contam só os marcados; ao lado de "Questões (N)", à direita, "2 de 4 marcados" e o link **Desmarcar**. A marca não fica gravada: some ao sair do caderno. No caderno de erros, as caixas fazem o papel do filtro Tópico, que saiu.

### Caderno em várias sessões (rodadas)
No Editar caderno, embaixo de "Ligar à sessão", o campo "Outras sessões": uma linha por sessão ligada (nome à esquerda, ✕ à direita; com revisão feita, no lugar do ✕ a contagem cinza "1 revisão feita") e o selField "Ligar a outra sessão", com as do mesmo tópico primeiro ("· mesmo tópico") e as que têm outro caderno indisponíveis. No Novo caderno, escolhida uma sessão cujo tópico já teve caderno numa sessão anterior, um aviso em `.qzprev` (fundo terciário, texto em `.nosep`) com o botão "Usar este caderno". Na tela do caderno, "Ligado às sessões 1 e 3" e, na seção Revisões, os botões de escolha "Sessão 1 · Sessão 3" (abre na última ligada). Dados: m.sx (outras sessões), m.rd[sessão] = {pd, pdt, pdx}; registros com qses; S.qh com sk.

### Banco de questões (antes Montar simulado)
Aberto pelo link "Banco de questões" no cabeçalho dos Avulsos. No topo, a chave Como simulado (ligada ao abrir): ligada, o botão é Montar simulado e há Tempo de prova; desligada, o botão é Criar caderno, sem tempo, e o caderno criado é avulso comum (bk:1) com cópias ligadas (q.src), tratado como o simulado em tudo que é cópia (qCpM: corrigir vale na origem, Tirar do caderno, excluir a original tira a cópia, fica fora do banco). Embaixo de cada disciplina, uma linha de abrir e fechar com o resumo em pedaços `.tdsep` ("Todos os cadernos · 5 de 6 assuntos"; sem espaço, cada parte desce inteira e o ponto some) abre as listas Cadernos (com 2 ou mais) e Assuntos (desmarcar o assunto leva os subassuntos; o resumo conta as folhas), com caixa, nome e "N questões" e uma linha fina (--m-ov) entre os itens (.qsimgp). Os subassuntos ficam recolhidos (desde 07/12): o assunto com 2 ou mais tem a setinha cinza à direita, na altura do nome (qsimto, ui.qsim.to); aberto, os subassuntos recuados ficam no mesmo bloco, e a linha vem só depois do último; fechado com só parte deles marcada, a linha cinza ganha "· 1 de 2 subassuntos" (pedaços .tdsep). Filtros Tipo, Nível, Origem e Situação em botões de escolha, só quando fazem diferença; a contagem de cada lista ignora a própria escolha (para dar para remarcar).

### Marcador do caderno de erros
Botão de ícone redondo ao lado da bandeira, na linha da questão, só depois de responder: marcador vazado para guardar, preenchido quando a questão está no caderno de erros (guardada ou automática). Tocar de novo tira.

### Modo foco
Tela cheia sobre o chão: disciplina, relógio grande (Timer Display), barra de progresso, ações centralizadas; antes de começar mostra as escolhas e uma contagem de 5 segundos.

## Do's and Don'ts

### Do:
- **Do** montar toda lista de dados nova como linhas de tabela: faixa de cabeçalho band-high em 0.75rem/700 caixa alta, linhas de 52px com fio de 1px.
- **Do** usar algarismos tabulares em todo número.
- **Do** esconder colunas por container query, da menos para a mais essencial, mantendo nome e ações.
- **Do** usar 8px em controles, 10px em cartões e 4px em peças miúdas.
- **Do** cortar em 6 itens, com "Mostrar mais", toda lista que pode crescer (menos as de marcar).
- **Do** pôr o nome de disciplina numa linha só, com reticências e title.
- **Do** dar a todo bloco de abrir e fechar o cabeçalho de linha inteira com a setinha cinza na ponta direita (na tabela, na primeira coluna).
- **Do** levar ações raras para o pé da lista aberta, como links com o nome inteiro.

### Don't:
- **Don't** usar o limão em nada além da linha da vez.
- **Don't** pintar texto, fundo ou cartão com a cor da disciplina; ela fica no quadradinho e na barra.
- **Don't** pôr sombra em cartão, tabela, painel ou botão que mora na página.
- **Don't** voltar às pílulas: botão, aba, busca e filtro têm 8px; só botão de ícone e interruptor são redondos.
- **Don't** dar fundo de pílula a link de texto no hover; o estado é sublinhado.
- **Don't** montar painel de cartões de mesmo peso onde cabe uma tabela.
- **Don't** deixar janela passar da altura da tela nem abrir janela no celular que não seja painel de baixo.
- **Don't** colar a setinha no título nem pôr setinhas em lados opostos para o mesmo tipo de bloco.
- **Don't** deixar ponto separador sozinho no fim ou no começo da linha, nem texto espremido entre o nome e o botão: ele desce para a linha de baixo.
