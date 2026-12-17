/**
 * PÁGINA "SOBRE"
 * ---------------------------------------------------------------
 * Nenhuma informação biográfica foi fornecida até agora.
 * Todos os campos abaixo são PROVISÓRIOS e estão marcados com
 * `provisional: true`. Ao substituir pelo conteúdo real, altere
 * `provisional` para `false` (o aviso "provisório" deixa de aparecer).
 */

export type TimelineItem = {
  period: string;
  title: string;
  place: string;
};

export const about = {
  /**
   * Fotografia profissional. Coloque o arquivo em
   * /public/images/sobre/ e informe o caminho, ex.: "/images/sobre/retrato.jpg".
   * Enquanto for `null`, o site exibe um quadro reservado para a foto.
   */
  portrait: null as null | { src: string; alt: string },

  intro: {
    provisional: true,
    lead: "Aqui entra uma frase do próprio Antônio sobre quem ele é e como trabalha.",
  },

  trajectory: {
    provisional: true,
    paragraphs: [
      "Texto provisório. Aqui entra a história do Antônio: como chegou à arquitetura, a ligação com Bangu e com a região, e o que aprendeu nas obras por onde passou.",
      "Texto provisório. Um segundo parágrafo pode falar do dia a dia do trabalho: o tipo de obra que mais faz, como atende as famílias e o que mais gosta de resolver.",
    ],
  },

  education: {
    provisional: true,
    items: [
      { period: "Ano — Ano", title: "Graduação em Arquitetura e Urbanismo", place: "Instituição a informar" },
      { period: "Ano", title: "Especialização / pós-graduação (se houver)", place: "Instituição a informar" },
    ] satisfies TimelineItem[],
  },

  experience: {
    provisional: true,
    items: [
      { period: "Ano — atual", title: "Atuação atual", place: "Escritório / cidade a informar" },
      { period: "Ano — Ano", title: "Experiência anterior", place: "Escritório / cidade a informar" },
      { period: "Ano — Ano", title: "Experiência anterior", place: "Escritório / cidade a informar" },
    ] satisfies TimelineItem[],
  },

  philosophy: {
    provisional: true,
    quote:
      "Espaço para uma frase do Antônio sobre o jeito dele de trabalhar — escrita com as palavras dele.",
    paragraphs: [
      "Texto provisório: como é atender cada família, ouvir o que ela precisa, respeitar o orçamento e acompanhar até a casa ficar pronta e regularizada.",
    ],
  },

  /** Informado pelo Antônio: o que ele está estudando agora. */
  now: {
    title: "Estudando agora",
    text: "Retomando a prática no Revit, com a metodologia BIM — o projeto feito como um modelo 3D da casa, com paredes, medidas e materiais ligados entre si, o que ajuda a enxergar a obra antes de ela começar.",
  },

  /** Confirmados: são os serviços oferecidos. */
  specialties: {
    provisional: false,
    items: [
      "Projeto de casa nova",
      "Estudo de viabilidade",
      "Obras e reformas",
      "Consultoria em impermeabilização",
      "Instalações elétricas de baixa tensão",
      "Pintura residencial",
      "Legalização de imóveis",
      "Regularização de IPTU",
      "Emissão de RRT",
    ],
  },
};
