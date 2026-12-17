import { isContactFormEnabled } from "@/lib/contact-config";
import { validateContact, type ContactPayload } from "@/lib/contact-schema";
import { site } from "@/content/site";

/**
 * Recebe o formulário de contato e envia por e-mail usando a API da Resend.
 * Variáveis necessárias: RESEND_API_KEY, CONTACT_TO_EMAIL (e, de preferência, CONTACT_FROM_EMAIL).
 */
export async function POST(request: Request) {
  if (!isContactFormEnabled()) {
    return Response.json({ ok: false, error: "O envio de mensagens não está configurado." }, { status: 503 });
  }

  let data: Partial<ContactPayload>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Requisição inválida." }, { status: 400 });
  }

  // Robôs costumam preencher todos os campos: finge sucesso e descarta.
  if (data.company) return Response.json({ ok: true });

  const errors = validateContact(data);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const name = data.name!.trim();
  const email = data.email!.trim();
  const phone = data.phone?.trim();
  const message = data.message!.trim();

  const failure = () =>
    Response.json(
      { ok: false, error: "Não foi possível enviar agora. Tente novamente ou use outro canal." },
      { status: 502 },
    );

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || `Site ${site.name} <onboarding@resend.dev>`,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `Contato pelo site — ${name}`,
        text: [`Nome: ${name}`, `E-mail: ${email}`, phone ? `Telefone: ${phone}` : null, "", message]
          .filter((l) => l !== null)
          .join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    console.error("Falha de rede ao enviar e-mail de contato", error);
    return failure();
  }

  if (!res.ok) {
    console.error("Falha ao enviar e-mail de contato", res.status, await res.text().catch(() => ""));
    return failure();
  }

  return Response.json({ ok: true });
}
