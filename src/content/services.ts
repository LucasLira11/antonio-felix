/**
 * SERVIÇOS
 * ---------------------------------------------------------------
 * Serviços confirmados: obras e reformas (residenciais — não está
 * atendendo obra comercial), projeto de casa nova, legalização na
 * prefeitura e emissão de RRT. Os textos de cada um ainda são
 * PROVISÓRIOS — revise com o Antônio (ajuste o que entra em cada serviço).
 *
 * `confirmed: true` = o serviço é oferecido de verdade.
 * Para adicionar um serviço, copie um item e troque os textos.
 */

export type Service = {
  code: string;
  title: string;
  summary: string;
  scope: string[];
  confirmed: boolean;
};

export const services: Service[] = [
  {
    code: "S—01",
    title: "Obras e reformas",
    summary:
      "Para quem quer mudar a casa que já tem: reformar, aumentar um cômodo, abrir a cozinha, aproveitar a laje ou subir mais um andar — com tudo planejado antes de quebrar a primeira parede. Atendimento residencial.",
    scope: ["Visita e medição da casa", "Estudo do que dá para fazer", "Projeto da reforma ou ampliação", "Mais um andar / laje"],
    confirmed: true,
  },
  {
    code: "S—02",
    title: "Projeto de casa nova",
    summary:
      "Para quem tem um terreno e quer construir do zero: a casa pensada para a sua família, o seu terreno e o seu orçamento, do primeiro desenho ao projeto para levar à obra.",
    scope: ["Conversa sobre o que a família precisa", "Estudo da casa no terreno", "Projeto completo para a obra"],
    confirmed: true,
  },
  {
    code: "S—03",
    title: "Legalização na prefeitura",
    summary:
      "Para quem precisa regularizar o imóvel ou aprovar uma obra: levantamento da situação, projeto dentro das regras e entrada do processo na prefeitura.",
    scope: ["Levantamento do imóvel", "Projeto para aprovação", "Acompanhamento do processo"],
    confirmed: true,
  },
  {
    code: "S—04",
    title: "Emissão de RRT",
    summary:
      "O RRT (Registro de Responsabilidade Técnica) é o documento em que o arquiteto assume a responsabilidade técnica por um projeto ou obra. Costuma ser pedido pela prefeitura, por bancos e por condomínios.",
    scope: ["RRT de projeto", "RRT de obra ou reforma", "Responsabilidade técnica com segurança"],
    confirmed: true,
  },
];

/**
 * COMO FUNCIONA — etapas em linguagem simples. PROVISÓRIO.
 */
export const process = {
  provisional: true,
  steps: [
    { n: "01", title: "Conversa", text: "Você conta pelo WhatsApp o que quer fazer. Já dá para tirar as primeiras dúvidas e combinar uma visita." },
    { n: "02", title: "Visita e medição", text: "O Antônio vai até a casa ou o terreno, mede tudo e entende a situação do imóvel." },
    { n: "03", title: "Projeto", text: "Você vê a proposta, opina, ajusta — e recebe o projeto pronto para a obra." },
    { n: "04", title: "Prefeitura", text: "Quando precisa de aprovação ou legalização, o processo é preparado e acompanhado até o fim." },
  ],
};
