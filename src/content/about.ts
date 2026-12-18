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
  portrait: {
    src: "/images/sobre/antonio-felix.jpg",
    alt: "Retrato de Antônio Félix, de camisa polo azul e óculos, sobre fundo claro",
  } as null | { src: string; alt: string },

  /** Informado pelo Antônio. */
  experienceLine: "Mais de 16 anos de experiência como arquiteto",

  /** Montado a partir do que o Antônio informou. Ajuste com as palavras dele. */
  intro: {
    provisional: false,
    lead: "Arquiteto e urbanista com mais de 16 anos de experiência, baseado em Bangu e atendendo famílias em todo o Rio de Janeiro.",
  },

  trajectory: {
    provisional: false,
    paragraphs: [
      "Formado em Arquitetura e Urbanismo pelas Faculdades Integradas Silva e Souza, o Antônio acompanha a casa do começo ao fim: projeto de casa nova, estudo de viabilidade, reformas e ampliações — e a documentação, com legalização do imóvel, regularização de IPTU e emissão de RRT.",
      "Também cuida da parte prática: consultoria em impermeabilização, instalações elétricas de baixa tensão e pintura. O atendimento é residencial, para casas e apartamentos.",
    ],
  },

  /** Informado pelo Antônio. */
  education: {
    provisional: false,
    items: [
      { period: "Formado em 2011", title: "Arquitetura e Urbanismo", place: "Faculdades Integradas Silva e Souza" },
    ] satisfies TimelineItem[],
  },

  /** Informado pelo Antônio. Acrescente escritórios e obras marcantes quando quiser. */
  experience: {
    provisional: false,
    items: [
      { period: "Há mais de 16 anos", title: "Arquiteto e urbanista", place: "Projetos, obras e documentação — Rio de Janeiro" },
      { period: "Obra em Copacabana", title: "Responsável técnico, com RRT", place: "Reforma de apartamento" },
    ] satisfies TimelineItem[],
  },

  /**
   * Jeito de trabalhar — AINDA SEM TEXTO DO ANTÔNIO.
   * Enquanto `provisional: true`, a seção fica escondida no site publicado.
   * Para mostrar: troque a frase e o parágrafo pelas palavras dele e
   * mude para `provisional: false`.
   */
  philosophy: {
    provisional: true,
    quote:
      "Espaço para uma frase do Antônio sobre o jeito dele de trabalhar — escrita com as palavras dele.",
    paragraphs: [
      "Texto provisório: como é atender cada família, ouvir o que ela precisa, respeitar o orçamento e acompanhar até a casa ficar pronta e regularizada.",
    ],
  },

  /** Cursos e treinamentos (com fotos enviadas pelo Antônio). */
  trainings: [
    {
      title: "Treinamento em fechadura eletrônica e videoporteiro",
      text: "Instalação e ligação de fechadura eletrônica, videoporteiro e interfone — parte da atualização em instalações elétricas de baixa tensão.",
      photos: [
        { src: "/images/sobre/treinamento/01.jpg", alt: "Videoporteiro sobre a bancada durante o treinamento, com chave de fenda e fios" },
        { src: "/images/sobre/treinamento/02.jpg", alt: "Fechadura eletrônica e placa de interfone abertas na bancada, com a fiação sendo ligada" },
        { src: "/images/sobre/treinamento/03.jpg", alt: "Detalhe da placa eletrônica do interfone ao lado da fechadura" },
      ],
    },
  ],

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
