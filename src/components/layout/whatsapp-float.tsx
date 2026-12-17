import { whatsappUrl } from "@/content/site";

/**
 * Botão fixo de WhatsApp no canto da tela — o canal principal do público.
 * Só aparece quando o número estiver preenchido em src/content/site.ts.
 */
export function WhatsappFloat() {
  const href = whatsappUrl();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-4 right-4 z-30 flex items-center gap-3 bg-ink py-3 pl-3 pr-4 text-paper shadow-[0_6px_24px_-8px_rgba(20,21,22,0.5)] transition-transform duration-300 hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
      aria-label="Conversar com Antônio Félix pelo WhatsApp (abre em nova aba)"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="text-redline-lt">
        <path d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.76 4.88-1.28A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.9.76.78-2.83-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.03 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.17 3.68c1.55.67 2.16.73 2.94.61.48-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.16-.46-.28Z" />
      </svg>
      <span className="annot-lg">WhatsApp</span>
    </a>
  );
}
