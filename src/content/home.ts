/**
 * TEXTOS DA PÁGINA INICIAL
 * ---------------------------------------------------------------
 * Linguagem direta, pensada para quem mora no Rio (a partir de Bangu) e quer
 * reformar, ampliar, construir ou legalizar a casa.
 *
 * PROVISÓRIOS — revise com o Antônio antes de publicar.
 */

export const home = {
  hero: {
    provisional: true,
    title: "Arquiteto para reformar, ampliar, construir e legalizar a sua casa — em todo o Rio de Janeiro.",
    /** Explicação logo abaixo do título. */
    statement:
      "Antes de quebrar parede ou comprar material, você tem um projeto: sabe o que vai ser feito, quanto vai gastar e fica com tudo certo na prefeitura.",
    /** Pontos rápidos logo abaixo do botão. */
    points: ["Mais de 16 anos como arquiteto", "Visita para medir a casa ou o terreno", "Atende todo o Rio de Janeiro"],
  },

  /** Comparação "sem projeto × com projeto". */
  why: {
    provisional: true,
    label: "Por que ter um projeto",
    title: "Obra sem projeto costuma sair mais cara",
    without: {
      title: "Sem projeto",
      items: [
        "Material comprado a mais (ou faltando no meio da obra)",
        "Parede que precisa ser desfeita e refeita",
        "Cômodo escuro, quente ou sem ventilação",
        "Casa sem documentação, difícil de vender ou financiar",
      ],
    },
    with: {
      title: "Com projeto",
      items: [
        "Você sabe o que vai fazer e quanto vai gastar antes de começar",
        "Pedreiro trabalha com desenho e medida certa",
        "Casa ventilada, clara e com espaço bem aproveitado",
        "Tudo regularizado na prefeitura",
      ],
    },
  },

  /** Slugs dos projetos mostrados na página inicial (ordem importa). */
  selectedProjects: ["apartamento-copacabana", "mais-um-andar", "casa-nova-terreno", "legalizacao-puxadinho"],

  /** Dúvidas frequentes. Edite, remova ou adicione perguntas à vontade. */
  faq: {
    provisional: true,
    label: "Dúvidas comuns",
    title: "Perguntas que todo mundo faz",
    items: [
      {
        q: "Preciso mesmo de arquiteto para reformar?",
        a: "Para trocar um piso, talvez não. Mas para mexer em parede, abrir janela, aumentar cômodo ou subir mais um andar, o projeto evita erro caro e garante que a obra fique segura e dentro das regras da prefeitura.",
      },
      {
        q: "Dá para subir mais um andar na minha casa?",
        a: "Depende da estrutura que já existe e das regras do terreno. O primeiro passo é uma avaliação da casa — a partir dela, o Antônio diz o que é possível fazer e como.",
      },
      {
        q: "Minha casa não é legalizada. Tem jeito?",
        a: "Na maioria dos casos, sim. O trabalho envolve levantar a situação do imóvel, preparar o projeto e dar entrada na prefeitura. Manda uma mensagem contando o caso.",
      },
      {
        q: "Quanto custa um projeto?",
        a: "Depende do tamanho e do tipo de serviço — uma reforma de um cômodo é diferente de uma casa nova. Conta o que você precisa pelo WhatsApp que o Antônio passa o orçamento.",
      },
      {
        q: "Minha laje está vazando. O que fazer?",
        a: "Antes de comprar qualquer produto, vale descobrir de onde vem a água. Na consultoria em impermeabilização, o Antônio vai até a casa, identifica a causa e indica a solução e o material certo.",
      },
      {
        q: "O IPTU da minha casa está errado. Tem como corrigir?",
        a: "Quando o cadastro na prefeitura não bate com a casa real — área diferente, construção que não aparece —, dá para pedir a regularização. O Antônio confere o cadastro, mede a casa e cuida do pedido.",
      },
      {
        q: "O que é RRT e quando eu preciso?",
        a: "É o Registro de Responsabilidade Técnica: o documento em que o arquiteto assume a responsabilidade pelo projeto ou pela obra. A prefeitura, o banco ou o condomínio costumam pedir. O Antônio emite o RRT do serviço que for feito.",
      },
      {
        q: "Faz obra comercial?",
        a: "No momento, não. O atendimento é para casas e apartamentos — obras e reformas residenciais.",
      },
      {
        q: "Atende em quais bairros?",
        a: "Todo o Rio de Janeiro. O Antônio é de Bangu, mas atende em qualquer bairro da cidade — é só mandar mensagem com o endereço da obra.",
      },
    ],
  },

  closing: {
    title: "Bora conversar sobre a sua obra?",
    text: "Conta o que você quer fazer — reforma, mais um andar, casa nova ou legalização. A resposta vem pelo canal que você preferir.",
  },
};
