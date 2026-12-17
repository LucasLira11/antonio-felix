# Direção de arte — Antônio Félix

## Conceito: “Folha de projeto”

O site é tratado como um **conjunto de pranchas técnicas editado como revista**. Cada página é uma folha numerada; cada projeto é uma prancha com carimbo; as anotações seguem a linguagem do desenho arquitetônico — cotas, níveis, eixos, linhas de terra e marcações em vermelho de revisão (o _redline_ que o arquiteto faz à mão sobre a planta impressa).

A ideia central é simples: **o desenho técnico é a grade invisível; a fotografia e a tipografia são a arquitetura construída sobre ela.** O resultado deve parecer rigoroso como um caderno de obra e sensível como uma revista de arquitetura.

Elemento assinatura: a **linha de terra (±0,00)**. Na primeira tela, o nome “Antônio Félix” se apoia sobre uma linha de nível vermelha, como uma edificação apoiada no terreno, e a fotografia começa exatamente abaixo dela. A mesma notação reaparece como divisor ao longo do site.

## Paleta

Evitamos o bege “arquitetura genérica”. A paleta vem do material de trabalho do arquiteto: papel de plotagem, grafite, concreto e caneta de revisão.

| Token        | Cor       | Uso                                                          |
| ------------ | --------- | ------------------------------------------------------------ |
| `paper`      | `#EDEDEA` | Fundo. Branco de papel de plotagem, neutro e levemente frio. |
| `paper-deep` | `#E2E2DE` | Planos secundários, áreas de imagem vazias.                  |
| `ink`        | `#141516` | Texto principal e seções escuras.                            |
| `graphite`   | `#56595C` | Texto secundário (contraste 5,9:1 sobre `paper`).            |
| `concrete`   | `#B9BAB6` | Linhas finas, grade e elementos decorativos.                 |
| `redline`    | `#BF3818` | Acento único: cotas, níveis, foco, estados ativos (6,7:1).   |
| `redline-lt` | `#FF6B47` | O mesmo acento sobre fundo escuro (6,5:1 sobre `ink`).       |

O vermelho é usado com parcimônia — nunca como cor de fundo, nunca decorativo sem função. Ele sempre _anota_ algo.

## Tipografia

- **Instrument Serif** (display): serifa de alto contraste e desenho estreito, com itálico expressivo. Usada em grandes corpos — nome, títulos de projeto, citações. Dá sensibilidade e voz editorial.
- **Archivo** (texto e interface, fonte variável com eixo de largura): grotesca de origem tipográfica latino-americana, racional e com personalidade. Usamos o eixo `wdth` para títulos de interface levemente expandidos e texto corrido em largura normal.
- **IBM Plex Mono** (anotações): a voz do desenho técnico — legendas, metadados, numeração de folhas, cotas e rótulos de seção.

Três famílias com papéis inequívocos: a serifa fala, a grotesca informa, a mono anota.

Escala fluida (via `clamp`), com contraste extremo entre o display (até ~15rem) e as anotações (0,6875–0,75rem em caixa-alta espaçada).

## Grade e espaçamento

- Grade de **12 colunas** com margens fluidas (`clamp(1.25rem, 4vw, 3.5rem)`), visível discretamente em alguns pontos como linhas de construção.
- Base de espaçamento de **8px**; ritmo vertical entre seções em degraus largos (`clamp(6rem, 14vw, 12rem)`), para que o espaço negativo funcione como pausa.
- Composições **assimétricas**: imagens que sangram para uma das bordas, textos deslocados para colunas inesperadas, blocos que ocupam 5, 7 ou 9 colunas — nunca a mesma estrutura duas vezes seguidas.
- Cantos retos em todo o site. Sem sombras. Hierarquia por escala, peso, espaço e linhas finas.

## Linguagem fotográfica

- Arquitetura contemporânea, interiores e materiais: concreto, madeira, pedra, vidro, luz natural rasante.
- Enquadramentos frontais e ortogonais, horizonte nivelado, poucas pessoas.
- Tratamento uniforme aplicado a todas as imagens (leve redução de saturação), para que fotografias de origens diferentes pareçam um único ensaio.
- Formatos grandes; legendas numeradas como figuras (“Fig. 03”).
- **Os projetos atuais são exemplos ilustrativos**, explicados com desenhos esquemáticos de antes e depois (traço preto = existente, vermelho = o que muda). Devem ser substituídos por obras reais, com fotos.

## Navegação

- Cabeçalho mínimo: monograma + itens numerados como folhas (`01 Projetos`, `02 Sobre`…), em mono.
- No celular, menu em tela cheia com itens em serifa grande, foco preso no menu e fechamento por `Esc`.
- Rodapé em formato de **carimbo de prancha** — tabela com nome, contato, folha e data.
- Transições de página com a View Transitions API (fade curto + leve deslocamento), sem bloquear a navegação.

## Movimento

- Entradas discretas (opacidade + 12–24px de deslocamento, ou recorte vertical revelando a imagem).
- O nome “nasce” da linha de terra na primeira visita; a linha se desenha da esquerda para a direita.
- Hover em imagens: aproximação lenta (escala 1,03 em 1,2s).
- Tudo desativado com `prefers-reduced-motion: reduce`.

## Referências

Revistas e publicações: _El Croquis_, _2G_, _A+U_, _Monografías_. Pranchas e carimbos de desenho técnico; cadernos de obra; sinalização de museus contemporâneos; portfólios de estúdios independentes que tratam o site como publicação, não como vitrine.
