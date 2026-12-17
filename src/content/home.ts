/**
 * TEXTOS DA PÁGINA INICIAL
 * ---------------------------------------------------------------
 * PROVISÓRIOS — redigidos apenas para compor o layout.
 * Revise com o profissional antes de publicar.
 */

export const home = {
  hero: {
    provisional: true,
    /** Apresentação curta ao lado da imagem principal. */
    statement:
      "Arquitetura pensada a partir do lugar, da luz e da matéria — com o rigor do desenho e o cuidado de quem vai habitar o espaço.",
    /** Projeto cuja capa aparece na primeira tela (slug em projects.ts). */
    featuredProject: "casa-eucalipto",
  },

  intro: {
    provisional: true,
    label: "Apresentação",
    /** Use *asteriscos* para destacar trechos em itálico serifado. */
    text: "Cada projeto começa pela *escuta* — do terreno, da luz ao longo do dia, de quem vai viver ali. O desenho vem depois, como resposta precisa a essas *condições*.",
  },

  /** Slugs dos projetos exibidos em destaque na página inicial (ordem importa). */
  selectedProjects: ["casa-muro", "apartamento-vao-livre", "casa-cedro"],

  principles: {
    provisional: true,
    label: "Princípios",
    items: [
      { title: "Lugar", text: "Texto provisório: o projeto nasce da leitura do terreno, do clima, da paisagem e da cidade ao redor." },
      { title: "Luz", text: "Texto provisório: a luz natural é tratada como material — orientando aberturas, sombras e percursos." },
      { title: "Matéria", text: "Texto provisório: poucos materiais, usados com verdade, que envelhecem bem e pedem pouca manutenção." },
    ],
  },

  closing: {
    title: "Um projeto começa\npor uma *conversa*.",
  },
};
