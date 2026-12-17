/**
 * CONFIGURAÇÃO GERAL DO SITE
 * ---------------------------------------------------------------
 * Dados de identidade, contato e navegação.
 *
 * Campos com valor `null` ainda não foram informados pelo profissional.
 * Enquanto forem `null`, o site NÃO exibe link ou botão para eles —
 * mostra apenas a indicação "a informar". Basta preencher o valor
 * para que o link correspondente passe a funcionar.
 */

export const site = {
  name: "Antônio Félix",
  /** Forma curta usada no monograma e em espaços reduzidos. */
  monogram: "AF",
  /** Área de atuação exibida junto ao nome. */
  discipline: "Arquitetura",
  /**
   * Descrição curta para SEO e Open Graph.
   * PROVISÓRIO — revisar com o profissional.
   */
  description:
    "Antônio Félix — arquitetura. Portfólio de projetos, apresentação profissional e contato.",
  locale: "pt_BR",
  /**
   * Modo de demonstração.
   * Enquanto `true`, o site exibe avisos de que textos, projetos e
   * imagens são provisórios. Mude para `false` quando todo o conteúdo
   * real tiver sido inserido.
   */
  demoMode: true,
  /** Ano exibido no rodapé. */
  year: 2026,
} as const;

export const contact = {
  /** Número completo com DDI e DDD, apenas dígitos. Ex.: "5511999999999" */
  whatsapp: null as string | null,
  /** Mensagem inicial sugerida ao abrir o WhatsApp. */
  whatsappMessage: "Olá, Antônio. Vi seu site e gostaria de conversar sobre um projeto.",
  /** Ex.: "contato@antoniofelix.com.br" */
  email: null as string | null,
  /** Apenas o usuário, sem @. Ex.: "antoniofelix.arq" */
  instagram: null as string | null,
  /** Cidade / região de atuação. Ex.: "São Paulo, SP" */
  location: null as string | null,
  /** Endereço completo, caso queira exibi-lo. */
  address: null as string | null,
  /** Registro profissional (CAU), caso queira exibi-lo. */
  registration: null as string | null,
};

export const navigation = [
  { href: "/projetos", label: "Projetos", sheet: "01" },
  { href: "/sobre", label: "Sobre", sheet: "02" },
  { href: "/servicos", label: "Serviços", sheet: "03" },
  { href: "/contato", label: "Contato", sheet: "04" },
] as const;

/* ---------- utilidades derivadas (não editar) ---------- */

export function whatsappUrl(): string | null {
  if (!contact.whatsapp) return null;
  const text = encodeURIComponent(contact.whatsappMessage);
  return `https://wa.me/${contact.whatsapp}?text=${text}`;
}

export function whatsappLabel(): string | null {
  const n = contact.whatsapp;
  if (!n) return null;
  // Formata números brasileiros: 55 11 99999 9999
  const m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `+55 ${m[1]} ${m[2]}-${m[3]}` : `+${n}`;
}

export function instagramUrl(): string | null {
  return contact.instagram ? `https://www.instagram.com/${contact.instagram}/` : null;
}

export function emailUrl(): string | null {
  return contact.email ? `mailto:${contact.email}` : null;
}
