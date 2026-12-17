/**
 * TEXTOS DA PÁGINA INICIAL
 * ---------------------------------------------------------------
 * Linguagem direta, pensada para quem mora em Bangu e região e quer
 * reformar, ampliar, construir ou legalizar a casa.
 *
 * PROVISÓRIOS — revise com o Antônio antes de publicar.
 * Trechos entre *asteriscos* aparecem em itálico.
 */

export const home = {
  hero: {
    provisional: true,
    /** Apresentação curta ao lado da imagem principal. */
    statement:
      "Arquiteto em Bangu. Projeto para você reformar, ampliar ou construir a sua casa do jeito certo — e regularizar tudo na prefeitura.",
    /** Projeto cuja capa aparece na primeira tela (slug em projects.ts). */
    featuredProject: "casa-eucalipto",
  },

  intro: {
    provisional: true,
    label: "Por que ter um projeto",
    text: "Obra sem projeto costuma sair *mais cara*: material sobrando, parede que vira e mexe precisa ser refeita, cômodo que fica escuro e abafado. Com o projeto, você sabe *o que vai fazer* e quanto vai gastar antes de comprar o primeiro saco de cimento.",
  },

  /** Slugs dos projetos exibidos em destaque na página inicial (ordem importa). */
  selectedProjects: ["casa-muro", "apartamento-vao-livre", "casa-cedro"],

  principles: {
    provisional: true,
    label: "Vantagens",
    title: "O que muda com *arquiteto*",
    items: [
      {
        title: "Economia",
        text: "Tudo planejado antes: menos desperdício de material, menos retrabalho e uma lista clara do que comprar em cada etapa.",
      },
      {
        title: "Casa melhor de morar",
        text: "Cômodos bem distribuídos, ventilação e luz natural pensadas para o calor do Rio — e espaço bem aproveitado em terreno pequeno.",
      },
      {
        title: "Documentação em dia",
        text: "Projeto aprovado e imóvel regularizado na prefeitura. Casa legalizada vale mais e dá menos dor de cabeça na hora de vender ou financiar.",
      },
    ],
  },

  /** Dúvidas frequentes. Edite, remova ou adicione perguntas à vontade. */
  faq: {
    provisional: true,
    label: "Dúvidas comuns",
    title: "Perguntas que *todo mundo* faz",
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
        q: "Atende em quais bairros?",
        a: "Bangu e região. Se você mora em outro bairro, manda mensagem mesmo assim para confirmar.",
      },
    ],
  },

  closing: {
    title: "Bora conversar sobre\na sua *obra*?",
    text: "Conta o que você quer fazer — reforma, mais um andar, casa nova ou legalização. A resposta vem pelo canal que você preferir.",
  },
};
