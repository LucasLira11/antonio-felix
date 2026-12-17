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
    lead: "Espaço reservado para uma frase de apresentação de Antônio Félix — quem é, como pensa a arquitetura e o que orienta o seu trabalho.",
  },

  trajectory: {
    provisional: true,
    paragraphs: [
      "Texto provisório. Aqui entra a trajetória profissional: como começou na arquitetura, os lugares por onde passou, os projetos e pessoas que marcaram a formação do seu olhar.",
      "Texto provisório. Um segundo parágrafo pode tratar do momento atual do escritório, da escala dos trabalhos e do tipo de cliente com quem costuma colaborar.",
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
      "Espaço para a filosofia de trabalho, em uma ou duas frases escritas pelo próprio profissional.",
    paragraphs: [
      "Texto provisório para desenvolver a filosofia: a relação com o lugar, a escolha dos materiais, o papel da luz, o diálogo com quem vai habitar o espaço.",
    ],
  },

  specialties: {
    provisional: true,
    items: ["Especialidade a confirmar", "Especialidade a confirmar", "Especialidade a confirmar"],
  },
};
