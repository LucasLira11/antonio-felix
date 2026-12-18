import type { DrawingKey } from "@/components/drawings/drawings";

/**
 * PROJETOS
 * ---------------------------------------------------------------
 * Cada projeto é explicado em linguagem simples: o que a família pediu,
 * o que precisava resolver, o que o projeto fez e o que foi entregue —
 * com um desenho de ANTES e DEPOIS e, quando houver, fotos da obra.
 *
 * Conteúdo atual:
 *   - "apartamento-copacabana" é uma OBRA REAL (`demo: false`), com fotos
 *     enviadas pelo Antônio, em que ele foi o responsável técnico (RRT).
 *   - Os demais são EXEMPLOS ILUSTRATIVOS (`demo: true`) dos tipos de
 *     trabalho que ele faz, com desenhos esquemáticos — não são obras reais.
 *
 * Para adicionar um projeto real:
 *   1. Coloque as fotos em /public/images/projetos/<slug>/ (01.jpg, 02.jpg…).
 *      Dica: `npm run images` otimiza fotos de celular.
 *   2. Copie um objeto abaixo, troque o `slug`, os textos e preencha `photos`.
 *   3. Marque `demo: false`.
 */

export type ProjectImage = {
  src: string;
  alt: string;
  orientation: "landscape" | "portrait";
  caption?: string;
};

/** Os serviços confirmados (ver services.ts). */
export type ServiceType = "Reforma e ampliação" | "Casa nova" | "Legalização";

export type Project = {
  slug: string;
  title: string;
  service: ServiceType;
  /** Uma ou duas linhas para a listagem. */
  summary: string;
  /** Texto livre sobre a obra (usado nas obras reais). */
  description?: string[];
  /** O papel do Antônio na obra, ex.: "Responsável técnico (RRT)". */
  role?: string;
  /** O que a família pediu. */
  request?: string;
  /** O que precisava ser resolvido. */
  problems?: string[];
  /** O que o projeto fez. */
  solution?: string[];
  /** O que foi entregue ao cliente. */
  deliverables?: string[];
  /** Ficha livre: adicione ou remova linhas. */
  specs: { label: string; value: string }[];
  /** Desenhos de antes e depois (opcionais). */
  before?: { drawing: DrawingKey; caption: string };
  after?: { drawing: DrawingKey; caption: string };
  /** Fotos reais da obra (opcional). */
  photos: ProjectImage[];
  location: string;
  /** `true` = exemplo ilustrativo, não é obra real. */
  demo: boolean;
};

const photo = (slug: string, n: number, alt: string, orientation: ProjectImage["orientation"] = "portrait", caption?: string): ProjectImage => ({
  src: `/images/projetos/${slug}/${String(n).padStart(2, "0")}.jpg`,
  alt,
  orientation,
  caption,
});

const COPA = "apartamento-copacabana";

export const projects: Project[] = [
  {
    slug: COPA,
    title: "Reforma de apartamento em Copacabana",
    service: "Reforma e ampliação",
    summary: "Obra de reforma em que o Antônio foi o responsável técnico, com emissão do RRT.",
    role: "Responsável técnico, com RRT",
    description: [
      "Reforma de um apartamento em Copacabana, com cozinha, banheiros, quartos e sala.",
      "O Antônio atuou como responsável técnico da obra e emitiu o RRT (Registro de Responsabilidade Técnica) — o documento que registra quem responde tecnicamente pelo serviço. Em reforma de apartamento, ele costuma ser pedido pelo condomínio antes de a obra começar.",
    ],
    specs: [
      { label: "Local", value: "Copacabana, Rio de Janeiro" },
      { label: "Tipo", value: "Reforma de apartamento" },
      { label: "Papel do Antônio", value: "Responsável técnico" },
      { label: "Documento", value: "RRT emitido" },
    ],
    photos: [
      photo(COPA, 1, "Sala com piso de taco em espinha de peixe, paredes claras e sanca de gesso", "portrait", "Sala"),
      photo(COPA, 2, "Sala com ar-condicionado, sanca de gesso e piso de taco", "portrait", "Sala"),
      photo(COPA, 3, "Cozinha com armários cinza e brancos, bancada de granito e piso claro", "portrait", "Cozinha"),
      photo(COPA, 4, "Cooktop e forno embutidos em bancada de granito, com coifa de vidro", "portrait", "Cozinha"),
      photo(COPA, 5, "Cozinha vista em direção à porta, com geladeira e armários altos", "portrait", "Cozinha"),
      photo(COPA, 6, "Bancada branca com duas banquetas", "landscape", "Bancada"),
      photo(COPA, 7, "Cuba quadrada sobre bancada de pedra, com parede de revestimento em ondas", "portrait", "Lavabo"),
      photo(COPA, 8, "Banheiro com bacia, cuba sobre bancada de pedra e revestimento claro", "portrait", "Banheiro"),
      photo(COPA, 9, "Banheiro com bancada de pedra e box de vidro", "portrait", "Banheiro"),
      photo(COPA, 10, "Box de banheiro com nicho na parede e chuveiro", "portrait", "Banheiro"),
      photo(COPA, 11, "Quarto com piso laminado, ar-condicionado e portas brancas", "portrait", "Quarto"),
      photo(COPA, 12, "Corredor com piso laminado e portas para os quartos e o banheiro", "portrait", "Corredor"),
    ],
    location: "Copacabana, Rio de Janeiro",
    demo: false,
  },
  {
    slug: "mais-um-andar",
    title: "Mais um andar sobre a laje",
    service: "Reforma e ampliação",
    summary: "A família cresceu e a casa térrea ficou pequena. A solução foi aproveitar a laje e construir o segundo andar com segurança.",
    request:
      "Uma casa térrea de dois quartos, onde agora moram cinco pessoas. A família queria mais dois quartos e um banheiro, sem precisar mudar de casa nem perder o quintal.",
    problems: [
      "Saber se a estrutura da casa aguenta mais um andar — e o que precisa reforçar.",
      "Encaixar uma escada sem roubar espaço da sala.",
      "Fazer a obra em etapas, com a família morando na casa.",
    ],
    solution: [
      "Avaliação da estrutura existente junto com engenheiro, antes de qualquer desenho.",
      "Escada pela lateral externa, deixando o térreo como está.",
      "Dois quartos e um banheiro no andar de cima, com janelas para ventilar dos dois lados.",
      "Obra dividida em etapas, com a lista de material de cada uma.",
    ],
    deliverables: ["Planta do térreo e do novo andar", "Cortes e fachada", "Lista de etapas da obra", "Documentação para a prefeitura"],
    specs: [
      { label: "Serviço", value: "Reforma e ampliação" },
      { label: "Área nova", value: "48 m² (exemplo)" },
      { label: "Quartos", value: "2 → 4" },
      { label: "Banheiros", value: "1 → 2" },
    ],
    before: { drawing: "andar-antes", caption: "Antes: casa térrea com a laje sem uso" },
    after: { drawing: "andar-depois", caption: "Depois: segundo andar com dois quartos, banheiro e escada lateral" },
    photos: [],
    location: "Exemplo ilustrativo",
    demo: true,
  },
  {
    slug: "cozinha-aberta",
    title: "Cozinha aberta e área de serviço",
    service: "Reforma e ampliação",
    summary: "Uma parede a menos e a casa inteira mudou: cozinha clara, ventilada e integrada à sala.",
    request:
      "A cozinha era escura, quente e apertada, separada da sala por uma parede. A área de serviço não cabia a máquina de lavar direito.",
    problems: [
      "Descobrir se a parede podia sair sem mexer na estrutura.",
      "Levar luz e ventilação para a cozinha.",
      "Organizar a área de serviço no mesmo espaço.",
    ],
    solution: [
      "Retirada da parede entre sala e cozinha, depois de confirmar que ela não era estrutural.",
      "Bancada no lugar da parede, que vira mesa de refeição rápida.",
      "Janela nova na cozinha para entrar luz e o ar circular.",
      "Área de serviço fechada com espaço certo para máquina e tanque.",
    ],
    deliverables: ["Planta da reforma", "Detalhe da bancada", "Pontos de água e luz", "Lista de material"],
    specs: [
      { label: "Serviço", value: "Reforma" },
      { label: "Área reformada", value: "32 m² (exemplo)" },
      { label: "Paredes removidas", value: "1" },
      { label: "Janelas novas", value: "1" },
    ],
    before: { drawing: "cozinha-antes", caption: "Antes: cozinha fechada e escura" },
    after: { drawing: "cozinha-depois", caption: "Depois: sala e cozinha juntas, com bancada e janela nova" },
    photos: [],
    location: "Exemplo ilustrativo",
    demo: true,
  },
  {
    slug: "casa-nova-terreno",
    title: "Casa nova em terreno de 10 × 25",
    service: "Casa nova",
    summary: "Do terreno vazio ao projeto completo: uma casa de dois quartos que aproveita bem o lote e já prevê crescer.",
    request:
      "Um casal com terreno próprio queria construir a primeira casa: dois quartos, garagem e quintal — e deixar pronta a possibilidade de subir mais um andar no futuro.",
    problems: [
      "Aproveitar o terreno sem desperdiçar espaço.",
      "Casa fresca, com ventilação e luz natural.",
      "Caber no orçamento e permitir construir por partes.",
    ],
    solution: [
      "Casa no meio do lote: garagem na frente e quintal nos fundos.",
      "Sala e cozinha juntas; quartos do lado mais fresco.",
      "Janelas em lados opostos para o vento atravessar a casa.",
      "Estrutura já calculada para receber mais um andar depois.",
    ],
    deliverables: ["Projeto completo para a obra", "Planta, cortes e fachadas", "Projeto para aprovação na prefeitura", "Estimativa de material"],
    specs: [
      { label: "Serviço", value: "Casa nova" },
      { label: "Terreno", value: "10 × 25 m (exemplo)" },
      { label: "Área da casa", value: "70 m² (exemplo)" },
      { label: "Quartos", value: "2" },
    ],
    before: { drawing: "terreno", caption: "Antes: terreno vazio de 250 m²" },
    after: { drawing: "casa-nova", caption: "Depois: casa com garagem, dois quartos e quintal" },
    photos: [],
    location: "Exemplo ilustrativo",
    demo: true,
  },
  {
    slug: "legalizacao-puxadinho",
    title: "Legalização de casa com puxadinho",
    service: "Legalização",
    summary: "Uma casa com um cômodo construído sem aprovação. O projeto colocou tudo no papel e deu entrada na prefeitura.",
    request:
      "A família queria vender a casa, mas o imóvel tinha um quarto construído nos fundos que nunca foi aprovado. Sem documentação, o comprador não conseguia financiar.",
    problems: [
      "Saber exatamente o que estava construído e o que constava na prefeitura.",
      "Ver se a parte nova estava dentro das regras ou precisava de ajuste.",
      "Montar a documentação e acompanhar o processo.",
    ],
    solution: [
      "Medição completa da casa como ela é hoje.",
      "Comparação com o que estava registrado na prefeitura.",
      "Projeto de legalização com tudo desenhado igual à casa real.",
      "Entrada do processo e acompanhamento até o fim.",
    ],
    deliverables: ["Levantamento da casa", "Projeto de legalização", "Entrada e acompanhamento na prefeitura"],
    specs: [
      { label: "Serviço", value: "Legalização" },
      { label: "Área a regularizar", value: "18 m² (exemplo)" },
      { label: "Motivo", value: "Venda com financiamento" },
      { label: "Situação", value: "Exemplo ilustrativo" },
    ],
    before: { drawing: "legal-antes", caption: "Antes: quarto dos fundos construído sem aprovação" },
    after: { drawing: "legal-depois", caption: "Depois: casa inteira regularizada" },
    photos: [],
    location: "Exemplo ilustrativo",
    demo: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}

export function getServiceTypes(): ServiceType[] {
  return Array.from(new Set(projects.map((p) => p.service)));
}

export function projectNumber(slug: string): string {
  const i = projects.findIndex((p) => p.slug === slug);
  return String(i + 1).padStart(2, "0");
}
