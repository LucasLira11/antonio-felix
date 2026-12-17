/** Validação compartilhada entre o formulário (cliente) e a rota da API (servidor). */
export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  message: string;
  /** Campo-armadilha contra robôs: deve chegar vazio. */
  company: string;
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(data: Partial<ContactPayload>): FieldErrors {
  const errors: FieldErrors = {};
  const name = (data.name ?? "").trim();
  const email = (data.email ?? "").trim();
  const phone = (data.phone ?? "").trim();
  const message = (data.message ?? "").trim();

  if (name.length < 2) errors.name = "Informe seu nome.";
  else if (name.length > 120) errors.name = "Nome muito longo.";
  if (!EMAIL.test(email) || email.length > 200) errors.email = "Informe um e-mail válido.";
  if (phone && !/^[\d\s()+-]{8,20}$/.test(phone)) errors.phone = "Telefone inválido.";
  if (message.length < 10) errors.message = "Conte um pouco mais (mínimo de 10 caracteres).";
  else if (message.length > 4000) errors.message = "Mensagem muito longa (máximo de 4000 caracteres).";
  return errors;
}
