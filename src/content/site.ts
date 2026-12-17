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
  /** Profissão exibida junto ao nome. */
  discipline: "Arquiteto e Urbanista",
  /** Bairro / cidade — aparece em títulos, rodapé e busca do Google. */
  place: "Bangu, Rio de Janeiro",
  /** Região atendida (texto livre). */
  serviceArea: "Bangu, Realengo, Campo Grande e Padre Miguel",
  /** Bairros atendidos, um por item (usado nos dados para o Google). */
  neighborhoods: ["Bangu", "Realengo", "Campo Grande", "Padre Miguel"],
  /**
   * Descrição curta para o Google e para quando o link é compartilhado.
   * PROVISÓRIO — revisar com o profissional.
   */
  description:
    "Antônio Félix, arquiteto e urbanista em Bangu, Rio de Janeiro. Projeto de casa nova, obras e reformas residenciais, impermeabilização, elétrica, pintura, legalização do imóvel, regularização de IPTU e RRT.",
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
  whatsapp: "5521991004627" as string | null,
  /** Mensagem inicial sugerida ao abrir o WhatsApp. */
  whatsappMessage: "Olá, Antônio! Vi seu site e queria conversar sobre uma obra.",
  /** Ex.: "contato@antoniofelix.com.br" */
  email: "afelixsoul@gmail.com" as string | null,
  /** Apenas o usuário, sem @. Ex.: "antoniofelix.arq" */
  instagram: "arq.antoniof" as string | null,
  /** Cidade / região de atuação. */
  location: "Bangu, Rio de Janeiro — RJ" as string | null,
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

export function whatsappUrl(message: string = contact.whatsappMessage): string | null {
  if (!contact.whatsapp) return null;
  const text = encodeURIComponent(message);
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
