/**
 * SERVIÇOS
 * ---------------------------------------------------------------
 * Serviços confirmados pelo Antonio, organizados em três grupos:
 *   Projeto — casa nova e estudo de viabilidade
 *   Obra — obras e reformas, pintura, elétrica de baixa tensão e
 *          consultoria em impermeabilização
 *   Documentação — legalização, regularização de IPTU e RRT
 * Atendimento RESIDENCIAL (no momento não está fazendo obra comercial).
 *
 * Os textos de cada serviço ainda são PROVISÓRIOS — revise com o Antonio.
 *
 * Para adicionar um serviço, copie um item, troque os textos e escolha o
 * grupo. `examples` lista slugs de projetos (src/content/projects.ts).
 */

export type ServiceGroupId = "projeto" | "obra" | "documentacao";

export type ServiceGroup = {
  id: ServiceGroupId;
  title: string;
  /** Uma linha que explica o grupo. */
  intro: string;
};

export type Service = {
  /** Usado como âncora na página de serviços (#id). */
  id: string;
  group: ServiceGroupId;
  title: string;
  summary: string;
  scope: string[];
  examples?: string[];
  confirmed: boolean;
};

export const serviceGroups: ServiceGroup[] = [
  { id: "projeto", title: "Projeto", intro: "Para planejar antes de construir ou comprar." },
  { id: "obra", title: "Obra e manutenção", intro: "Para reformar, ampliar e cuidar da casa." },
  { id: "documentacao", title: "Documentação", intro: "Para deixar o imóvel em dia com a prefeitura." },
];

export const services: Service[] = [
  // ---------- Projeto ----------
  {
    id: "casa-nova",
    group: "projeto",
    title: "Projeto de casa nova",
    summary:
      "Para quem tem um terreno e quer construir do zero: a casa pensada para a sua família, o seu terreno e o seu orçamento, do primeiro desenho ao projeto para levar à obra.",
    scope: ["Conversa sobre o que a família precisa", "Estudo da casa no terreno", "Projeto completo para a obra"],
    examples: ["casa-nova-terreno"],
    confirmed: true,
  },
  {
    id: "viabilidade",
    group: "projeto",
    title: "Estudo de viabilidade",
    summary:
      "Antes de comprar um terreno ou começar uma obra: descobrir o que dá para construir ali, o que as regras permitem e se a ideia cabe no orçamento.",
    scope: ["Análise do terreno ou do imóvel", "O que as regras da prefeitura permitem", "Estimativa do tamanho e do custo"],
    confirmed: true,
  },

  // ---------- Obra e manutenção ----------
  {
    id: "obras-reformas",
    group: "obra",
    title: "Obras e reformas",
    summary:
      "Para quem quer mudar a casa que já tem: reformar, aumentar um cômodo, abrir a cozinha, aproveitar a laje ou subir mais um andar — com tudo planejado antes de quebrar a primeira parede.",
    scope: ["Visita e medição da casa", "Projeto da reforma ou ampliação", "Mais um andar / laje", "Acompanhamento da obra"],
    examples: ["apartamento-copacabana", "mais-um-andar", "cozinha-aberta"],
    confirmed: true,
  },
  {
    id: "impermeabilizacao",
    group: "obra",
    title: "Consultoria em impermeabilização",
    summary:
      "Laje vazando, parede com infiltração, mofo que não sai: o Antonio identifica de onde vem a água e indica a solução e o material certo, para não gastar à toa.",
    scope: ["Vistoria no local", "Diagnóstico da causa", "Indicação da solução e do material"],
    confirmed: true,
  },
  {
    id: "eletrica",
    group: "obra",
    title: "Instalações elétricas de baixa tensão",
    summary:
      "Instalação elétrica da casa feita do jeito certo: tomadas, iluminação, circuitos e quadro de luz, seja na obra nova, na reforma ou para adequar uma instalação antiga.",
    scope: ["Tomadas, iluminação e circuitos", "Quadro de luz", "Adequação de instalação antiga"],
    confirmed: true,
  },
  {
    id: "pintura",
    group: "obra",
    title: "Pintura residencial",
    summary: "Pintura da casa por dentro e por fora, com a preparação da parede e a tinta certa para cada lugar.",
    scope: ["Pintura interna e externa", "Preparação da parede", "Indicação de tinta e acabamento"],
    confirmed: true,
  },

  // ---------- Documentação ----------
  {
    id: "legalizacao",
    group: "documentacao",
    title: "Legalização de imóveis",
    summary:
      "Para quem precisa regularizar o imóvel ou aprovar uma obra: levantamento da situação, projeto dentro das regras e entrada do processo na prefeitura.",
    scope: ["Levantamento do imóvel", "Projeto para aprovação", "Acompanhamento do processo"],
    examples: ["legalizacao-puxadinho"],
    confirmed: true,
  },
  {
    id: "iptu",
    group: "documentacao",
    title: "Regularização de IPTU",
    summary:
      "Quando o cadastro do imóvel na prefeitura não bate com a casa real — área errada, construção que não aparece, dados desatualizados — o Antonio cuida da regularização.",
    scope: ["Conferência do cadastro do imóvel", "Medição da área construída", "Pedido de regularização na prefeitura"],
    confirmed: true,
  },
  {
    id: "rrt",
    group: "documentacao",
    title: "Emissão de RRT",
    summary:
      "O RRT (Registro de Responsabilidade Técnica) é o documento em que o arquiteto assume a responsabilidade técnica por um projeto ou obra. Costuma ser pedido pela prefeitura, por bancos e por condomínios.",
    scope: ["RRT de projeto", "RRT de obra ou reforma", "Responsabilidade técnica com segurança"],
    examples: ["apartamento-copacabana"],
    confirmed: true,
  },
];

export function servicesInGroup(group: ServiceGroupId): Service[] {
  return services.filter((s) => s.group === group);
}

/**
 * COMO FUNCIONA — etapas em linguagem simples. PROVISÓRIO.
 */
export const process = {
  provisional: true,
  steps: [
    { n: "01", title: "Conversa", text: "Você conta pelo WhatsApp o que quer fazer. Já dá para tirar as primeiras dúvidas e combinar uma visita." },
    { n: "02", title: "Visita e medição", text: "O Antonio vai até a casa ou o terreno, mede tudo e entende a situação do imóvel." },
    { n: "03", title: "Projeto", text: "Você vê a proposta, opina, ajusta — e recebe o projeto pronto para a obra." },
    { n: "04", title: "Prefeitura", text: "Quando precisa de aprovação ou legalização, o processo é preparado e acompanhado até o fim." },
  ],
};
