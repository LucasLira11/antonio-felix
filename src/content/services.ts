/**
 * SERVIÇOS
 * ---------------------------------------------------------------
 * Os serviços reais de Antônio Félix AINDA NÃO FORAM CONFIRMADOS.
 *
 * A lista abaixo é apenas uma ESTRUTURA DE EXEMPLO, com áreas comuns
 * em escritórios de arquitetura, para mostrar como a página se comporta.
 * Cada item tem `confirmed: false` — enquanto estiver assim, o site
 * exibe a marcação "a confirmar".
 *
 * Para publicar: mantenha apenas os serviços realmente prestados,
 * ajuste os textos e altere `confirmed` para `true`.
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
    title: "Projeto de arquitetura",
    summary:
      "Exemplo de estrutura: do estudo preliminar ao projeto executivo de uma edificação nova.",
    scope: ["Estudo preliminar", "Anteprojeto", "Projeto legal", "Projeto executivo"],
    confirmed: false,
  },
  {
    code: "S—02",
    title: "Arquitetura de interiores",
    summary:
      "Exemplo de estrutura: projeto de interiores com definição de layout, materiais, iluminação e mobiliário.",
    scope: ["Layout", "Marcenaria", "Iluminação", "Especificação de materiais"],
    confirmed: false,
  },
  {
    code: "S—03",
    title: "Reforma e requalificação",
    summary:
      "Exemplo de estrutura: intervenção em edificações existentes, adequando uso, conforto e linguagem.",
    scope: ["Levantamento", "Diagnóstico", "Projeto de intervenção"],
    confirmed: false,
  },
  {
    code: "S—04",
    title: "Acompanhamento de obra",
    summary:
      "Exemplo de estrutura: visitas técnicas e apoio às decisões durante a execução.",
    scope: ["Visitas técnicas", "Compatibilização", "Apoio a fornecedores"],
    confirmed: false,
  },
];

/**
 * ETAPAS DO PROCESSO — também provisórias.
 */
export const process = {
  provisional: true,
  steps: [
    { n: "01", title: "Conversa inicial", text: "Texto provisório: entendimento do desejo, do terreno ou do imóvel, do programa e do orçamento." },
    { n: "02", title: "Estudo", text: "Texto provisório: primeiras hipóteses de implantação, volumetria e organização dos espaços." },
    { n: "03", title: "Desenvolvimento", text: "Texto provisório: detalhamento técnico, materiais e compatibilização com projetos complementares." },
    { n: "04", title: "Obra", text: "Texto provisório: acompanhamento da execução até a entrega." },
  ],
};
