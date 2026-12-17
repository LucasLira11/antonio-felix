/**
 * PROJETOS
 * ---------------------------------------------------------------
 * Para adicionar um projeto:
 *   1. Crie a pasta /public/images/projetos/<slug>/ com as fotos.
 *   2. Copie um dos objetos abaixo, troque o `slug` e preencha os campos.
 *   3. Pronto: a listagem, a página individual, o sitemap e a navegação
 *      "próximo projeto" são gerados automaticamente.
 *
 * ATENÇÃO — conteúdo atual:
 *   Todos os projetos desta lista são DEMONSTRATIVOS (`demo: true`).
 *   Nomes, locais, anos, áreas e textos são fictícios, e as fotografias
 *   são imagens ilustrativas de terceiros (ver `credit` em cada imagem).
 *   NÃO são obras de Antônio Félix. Substitua pelos projetos reais e
 *   remova os demonstrativos antes de publicar.
 */

export type ImageCredit = {
  /** Autor, quando conhecido. */
  author?: string;
  source: string;
  url: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  /** Proporção original — orienta a composição da galeria. */
  orientation: "landscape" | "portrait";
  caption?: string;
  /** Crédito obrigatório quando a imagem não é do próprio profissional. */
  credit?: ImageCredit;
};

export type Category = "Residencial" | "Interiores" | "Comercial" | "Institucional";

export type Project = {
  slug: string;
  title: string;
  /** Frase curta que acompanha o título. */
  subtitle: string;
  category: Category;
  location: string;
  year: string;
  status: "Construído" | "Em obra" | "Em desenvolvimento" | "Estudo";
  /** Resumo de uma ou duas linhas para a listagem. */
  summary: string;
  concept: string[];
  description: string[];
  /** Ficha técnica livre: adicione ou remova linhas à vontade. */
  specs: { label: string; value: string }[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  /** `true` = conteúdo fictício para demonstração. */
  demo: boolean;
};

/** Crédito de imagem ilustrativa do Unsplash (licença Unsplash — uso livre). */
const unsplash = (id: string): ImageCredit => ({
  source: "Unsplash",
  url: `https://images.unsplash.com/photo-${id}`,
});

const img = (
  slug: string,
  n: number,
  orientation: ProjectImage["orientation"],
  alt: string,
  unsplashId: string,
  caption?: string,
): ProjectImage => ({
  src: `/images/projetos/${slug}/${String(n).padStart(2, "0")}.jpg`,
  alt,
  orientation,
  caption,
  credit: unsplash(unsplashId),
});

export const projects: Project[] = [
  {
    slug: "casa-muro",
    title: "Casa Muro",
    subtitle: "Um muro escuro protege a rua; por trás dele, a casa se abre inteira para o jardim.",
    category: "Residencial",
    location: "Bairro residencial (fictício)",
    year: "2025",
    status: "Construído",
    summary: "Residência térrea com pavimento superior recuado, organizada entre um muro de proteção e um pátio com piscina.",
    concept: [
      "O muro não é limite, é o primeiro cômodo da casa: filtra a rua, define a entrada e prepara a passagem para o interior.",
      "Texto demonstrativo. A partir dele, os ambientes se distribuem em uma sequência de luz crescente — da penumbra do acesso à claridade do pátio — enquanto madeira e pedra repetem, por dentro, os materiais da fachada.",
    ],
    description: [
      "Texto demonstrativo. O programa se divide em dois volumes: o social, no térreo, totalmente aberto para o jardim por grandes panos de vidro; e o íntimo, no pavimento superior, protegido por brises de madeira.",
      "A escada, solta da parede, funciona como peça de mobiliário e conduz diretamente à área da piscina. A cobertura avança sobre a varanda e garante sombra nas horas mais quentes do dia.",
      "Os materiais foram escolhidos pela durabilidade e pelo envelhecimento digno: madeira tratada, pedra natural, concreto aparente e esquadrias em alumínio escuro.",
    ],
    specs: [
      { label: "Área construída", value: "340 m² (fictício)" },
      { label: "Terreno", value: "600 m² (fictício)" },
      { label: "Programa", value: "4 suítes, estar, cozinha, piscina" },
      { label: "Materiais", value: "Madeira, pedra, concreto, vidro" },
    ],
    cover: img("casa-muro", 0, "landscape", "Fachada de residência contemporânea com volume revestido em madeira e muro escuro junto à calçada", "1600566753190-17f0baa2a6c3"),
    gallery: [
      img("casa-muro", 1, "landscape", "A mesma fachada ao anoitecer, com a iluminação interna revelando a escada atrás da madeira", "1600566753376-12c8ab7fb75b", "Fachada ao entardecer"),
      img("casa-muro", 2, "portrait", "Piscina iluminada à noite junto à fachada envidraçada com brises", "1600573472556-e636c2acda88", "Pátio à noite"),
      img("casa-muro", 3, "portrait", "Piscina estreita ao longo da casa, com deck de madeira e guarda-corpo de vidro", "1600573472592-401b489a3cdc", "Raia junto ao muro"),
      img("casa-muro", 4, "landscape", "Estar com escada vazada e vista para a piscina através de portas de vidro", "1600573472550-8090b5e0745e", "Escada e estar"),
      img("casa-muro", 6, "landscape", "Sala integrada aberta para a varanda e a piscina", "1600566753151-384129cf4e3e", "Estar e varanda"),
      img("casa-muro", 5, "portrait", "Banheiro com banheira livre, revestimento claro e piso escuro", "1600566752355-35792bedcfea", "Banho da suíte"),
      img("casa-muro", 7, "landscape", "Quarto com janela de piso a teto voltada para as árvores", "1600573472591-ee6b68d14c68", "Suíte"),
    ],
    demo: true,
  },
  {
    slug: "casa-eucalipto",
    title: "Casa Eucalipto",
    subtitle: "A casa se organiza em torno de uma árvore existente — e não o contrário.",
    category: "Residencial",
    location: "Região de mata (fictício)",
    year: "2024",
    status: "Construído",
    summary: "Volume escuro suspenso sobre um térreo transparente, implantado para preservar o grande eucalipto do terreno.",
    concept: [
      "A árvore já estava ali. O projeto começa por ela: o volume superior se afasta da copa, e o térreo se abre para a sombra que ela produz.",
      "Texto demonstrativo. O contraste entre o bloco escuro, quase fechado, e o pavimento inferior envidraçado faz a casa parecer flutuar sobre o jardim — especialmente ao anoitecer, quando a luz interna desenha a base.",
    ],
    description: [
      "Texto demonstrativo. No térreo, estar, jantar e cozinha formam um único espaço contínuo, com esquadrias que correm inteiramente e transformam a sala em varanda.",
      "No pavimento superior, os quartos recebem luz filtrada por aberturas verticais estreitas, que garantem privacidade em relação à rua e enquadram a copa da árvore.",
      "A madeira do forro e dos painéis aquece o interior e dialoga com o tronco do eucalipto, visível de quase todos os ambientes.",
    ],
    specs: [
      { label: "Área construída", value: "280 m² (fictício)" },
      { label: "Terreno", value: "750 m² (fictício)" },
      { label: "Programa", value: "3 quartos, estar integrado, escritório" },
      { label: "Materiais", value: "Painel metálico, madeira, vidro" },
    ],
    cover: img("casa-eucalipto", 0, "landscape", "Residência com volume superior escuro e térreo envidraçado iluminado ao entardecer, sob um grande eucalipto", "1600585154363-67eb9e2e2099"),
    gallery: [
      img("casa-eucalipto", 1, "landscape", "Vista diurna da casa a partir do jardim, com o eucalipto à frente", "1600607688969-a5bfcd646154", "Implantação junto à árvore"),
      img("casa-eucalipto", 2, "portrait", "Fachada escura com aberturas verticais estreitas e acesso iluminado", "1600585154526-990dced4db0d", "Acesso"),
      img("casa-eucalipto", 3, "portrait", "Quarto em tons claros com luminária pendente e janela alta", "1600607687126-8a3414349a51", "Quarto"),
      img("casa-eucalipto", 4, "landscape", "Fachada noturna com as aberturas verticais iluminadas por dentro", "1600585153490-76fb20a32601", "Fachada à noite"),
      img("casa-eucalipto", 5, "portrait", "Cozinha com bancada branca, banquetas de madeira e pendentes pretos", "1600607686527-6fb886090705", "Cozinha"),
      img("casa-eucalipto", 6, "landscape", "Estar integrado com lareira, revestimento de pedra e portas abertas para a varanda", "1600585154084-4e5fe7c39198", "Estar"),
      img("casa-eucalipto", 7, "landscape", "Jardim e varanda coberta vistos sob a copa do eucalipto", "1600607688960-e095ff83135c", "Jardim"),
    ],
    demo: true,
  },
  {
    slug: "apartamento-vao-livre",
    title: "Apartamento Vão Livre",
    subtitle: "Menos paredes, mais profundidade: um apartamento pensado como um único ambiente.",
    category: "Interiores",
    location: "Centro urbano (fictício)",
    year: "2025",
    status: "Construído",
    summary: "Reforma de interiores que remove divisórias e organiza o apartamento por meio de marcenaria, iluminação e materiais.",
    concept: [
      "Em vez de dividir, o projeto ordena: a marcenaria assume o papel das paredes e libera a planta para que a luz atravesse o apartamento de ponta a ponta.",
      "Texto demonstrativo. Uma paleta reduzida — madeira natural, branco e preto — garante continuidade entre estar, jantar e cozinha, e deixa os objetos do morador em primeiro plano.",
    ],
    description: [
      "Texto demonstrativo. A escada existente foi redesenhada com degraus de madeira e guarda-corpo leve, tornando-se o elemento escultórico do espaço.",
      "A cozinha se integra ao estar por uma ilha central que concentra preparo e refeições rápidas. A iluminação combina luz difusa no forro e pontos de destaque sobre as superfícies de trabalho.",
    ],
    specs: [
      { label: "Área", value: "160 m² (fictício)" },
      { label: "Escopo", value: "Interiores e marcenaria" },
      { label: "Prazo de obra", value: "5 meses (fictício)" },
      { label: "Materiais", value: "Carvalho, laca branca, aço" },
    ],
    cover: img("apartamento-vao-livre", 0, "landscape", "Sala de estar ampla com sofá claro, painel de madeira e grandes janelas", "1600607687939-ce8a6c25118c"),
    gallery: [
      img("apartamento-vao-livre", 1, "landscape", "Mesa de jantar escura com escada aberta e painel de concreto ao fundo", "1600607687920-4e2a09cf159d", "Jantar e escada"),
      img("apartamento-vao-livre", 2, "portrait", "Escada de madeira com guarda-corpo metálico vista de cima, em pé-direito duplo", "1502005229762-cf1b2da7c5d6", "Pé-direito duplo"),
      img("apartamento-vao-livre", 3, "landscape", "Cozinha branca com ilha, banquetas de madeira e pendentes pretos", "1600585152220-90363fe7e115", "Cozinha"),
      img("apartamento-vao-livre", 4, "landscape", "Banheiro com bancada de madeira, mármore claro e janela de piso a teto", "1600607688066-890987f18a86", "Banho"),
      img("apartamento-vao-livre", 5, "landscape", "Estar e jantar integrados, com lareira e portas abertas para o exterior", "1604014237800-1c9102c219da", "Estar integrado"),
    ],
    demo: true,
  },
  {
    slug: "casa-cedro",
    title: "Casa Cedro",
    subtitle: "Dois volumes, dois materiais: o branco que reflete e a madeira que aquece.",
    category: "Residencial",
    location: "Bairro jardim (fictício)",
    year: "2023",
    status: "Construído",
    summary: "Residência de dois pavimentos compostos por volumes puros, com revestimento em madeira marcando a área íntima.",
    concept: [
      "A casa é lida como a soma de dois prismas — um branco, outro revestido em madeira — encaixados sobre um térreo recuado.",
      "Texto demonstrativo. O jogo entre cheios e vazios produz sombras profundas na fachada e protege as aberturas do sol da tarde.",
    ],
    description: [
      "Texto demonstrativo. O térreo concentra as áreas sociais, abertas para um jardim posterior; o pavimento superior reúne os quartos, voltados para a vista.",
      "Por dentro, a escada é tratada como um objeto leve, com degraus de madeira sobre estrutura metálica.",
    ],
    specs: [
      { label: "Área construída", value: "260 m² (fictício)" },
      { label: "Terreno", value: "420 m² (fictício)" },
      { label: "Programa", value: "3 suítes, estar, jardim" },
      { label: "Materiais", value: "Reboco branco, cedro, vidro" },
    ],
    cover: img("casa-cedro", 0, "landscape", "Residência com volume branco e volume revestido de madeira, gramado e caminho de pedras à frente", "1600047509807-ba8f99d2cdde"),
    gallery: [
      img("casa-cedro", 1, "landscape", "Fachada frontal com garagem escura, volume de madeira e jardim", "1600047509358-9dc75507daeb", "Fachada"),
      img("casa-cedro", 2, "landscape", "Fachada posterior branca com varanda coberta voltada para o jardim", "1600047509782-20d39509f26d", "Fachada posterior"),
      img("casa-cedro", 3, "landscape", "Escada de madeira vazada em sala com pé-direito duplo e pendente dourado", "1600047508788-786f3865b4b9", "Escada"),
    ],
    demo: true,
  },
  {
    slug: "casa-cal",
    title: "Casa Cal",
    subtitle: "Volumes brancos e luz rasante: a arquitetura como exercício de sombra.",
    category: "Residencial",
    location: "Litoral (fictício)",
    year: "2026",
    status: "Em desenvolvimento",
    summary: "Estudo de volumes caiados sobrepostos, em que a luz intensa do litoral desenha a forma ao longo do dia.",
    concept: [
      "Sob o sol forte, o branco deixa de ser neutro: cada recuo e cada balanço viram linhas de sombra que mudam de hora em hora.",
      "Texto demonstrativo. O projeto trabalha com poucos elementos — paredes espessas, aberturas profundas, pátios sombreados — para criar conforto térmico sem depender de sistemas mecânicos.",
    ],
    description: [
      "Texto demonstrativo. Os volumes se escalonam para acompanhar o terreno e criar terraços em diferentes níveis, cada um com uma orientação de vista distinta.",
      "O acabamento em cal, aplicado em camadas, confere à superfície uma textura viva, que se torna parte da linguagem do projeto.",
    ],
    specs: [
      { label: "Área prevista", value: "220 m² (fictício)" },
      { label: "Etapa", value: "Anteprojeto" },
      { label: "Programa", value: "Casa de veraneio, 3 quartos" },
      { label: "Materiais", value: "Alvenaria caiada, madeira" },
    ],
    cover: img("casa-cal", 0, "landscape", "Casa branca de volumes cúbicos sobrepostos sob céu azul, com caminho de acesso entre plantas", "1523217582562-09d0def993a6"),
    gallery: [
      img("casa-cal", 1, "portrait", "Volumes brancos em balanço com aberturas recortadas contra o céu", "1628012209120-d9db7abf7eab", "Estudo de volumes"),
      img("casa-cal", 2, "portrait", "Fachada branca de módulos empilhados com varandas profundas", "1479839672679-a46483c0e7c8", "Referência de fachada"),
    ],
    demo: true,
  },
];

/* ---------- consultas (não editar) ---------- */

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return {
    index: i,
    prev: projects[(i - 1 + n) % n],
    next: projects[(i + 1) % n],
  };
}

export function getCategories(): Category[] {
  return Array.from(new Set(projects.map((p) => p.category)));
}

export function projectNumber(slug: string): string {
  const i = projects.findIndex((p) => p.slug === slug);
  return `P—${String(i + 1).padStart(2, "0")}`;
}

/** Todas as imagens de terceiros usadas no site, para a página de créditos. */
export function getImageCredits() {
  const list: { project: Project; image: ProjectImage }[] = [];
  for (const project of projects) {
    for (const image of [project.cover, ...project.gallery]) {
      if (image.credit && !list.some((x) => x.image.src === image.src)) {
        list.push({ project, image });
      }
    }
  }
  return list;
}

export { unsplash };

export function creditLabel(credit: ImageCredit): string {
  return credit.author ? `${credit.author} / ${credit.source}` : credit.source;
}
