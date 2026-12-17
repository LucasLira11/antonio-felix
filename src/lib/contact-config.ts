/**
 * O formulário de contato só é exibido quando o envio está configurado
 * (variáveis de ambiente da Resend). Assim nenhum botão "finge" funcionar.
 */
export function isContactFormEnabled(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
}
