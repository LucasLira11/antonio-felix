"use client";

import { useId, useState } from "react";
import { validateContact, type ContactPayload, type FieldErrors } from "@/lib/contact-schema";
import { cn } from "@/lib/cn";
import { ArrowRight } from "@/components/ui/icons";

type Status = "idle" | "sending" | "sent" | "error";

const empty: ContactPayload = { name: "", email: "", phone: "", message: "", company: "" };

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const uid = useId();

  const set = (k: keyof ContactPayload) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        setValues(empty);
      } else {
        if (json.errors) setErrors(json.errors);
        setServerError(json.error ?? "Não foi possível enviar. Verifique os campos e tente novamente.");
        setStatus("error");
      }
    } catch {
      setServerError("Sem conexão. Tente novamente em instantes.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border border-ink p-8">
        <p className="annot text-redline">Mensagem enviada</p>
        <p className="display-md mt-4">Obrigado pelo contato.</p>
        <p className="mt-4 text-graphite">A resposta chega no e-mail informado.</p>
        <button type="button" className="annot-lg link-draw mt-8" onClick={() => setStatus("idle")}>
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={`${uid}-note`}>
      <p id={`${uid}-note`} className="annot mb-8 text-graphite">
        Campos marcados com * são obrigatórios
      </p>
      <div className="grid gap-x-[var(--gutter)] sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Nome *" error={errors.name}>
          <input id={`${uid}-name`} name="name" autoComplete="name" value={values.name} onChange={set("name")} required aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-err` : undefined} className={input} />
        </Field>
        <Field id={`${uid}-email`} label="E-mail *" error={errors.email}>
          <input id={`${uid}-email`} name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set("email")} required aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-err` : undefined} className={input} />
        </Field>
      </div>
      <Field id={`${uid}-phone`} label="Telefone / WhatsApp" error={errors.phone}>
        <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${uid}-phone-err` : undefined} className={input} />
      </Field>
      <Field id={`${uid}-message`} label="Sobre o projeto *" error={errors.message}>
        <textarea id={`${uid}-message`} name="message" rows={6} value={values.message} onChange={set("message")} required aria-invalid={!!errors.message} aria-describedby={errors.message ? `${uid}-message-err` : undefined} className={cn(input, "resize-y")} placeholder="Terreno, imóvel, cidade, prazo, o que imagina…" />
      </Field>

      {/* Armadilha para robôs — invisível para pessoas */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-company`}>Empresa</label>
        <input id={`${uid}-company`} name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button type="submit" className="btn group" disabled={status === "sending"}>
          {status === "sending" ? "Enviando…" : "Enviar mensagem"}
          <ArrowRight className="arrow" />
        </button>
        <p role="alert" className="text-sm text-redline">
          {status === "error" ? serverError : ""}
        </p>
      </div>
    </form>
  );
}

const input =
  "block w-full border-0 border-b border-ink/40 bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-graphite/70 focus:border-redline focus:shadow-[0_1px_0_0_var(--color-redline)] focus-visible:outline-none aria-[invalid=true]:border-redline";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <label htmlFor={id} className="annot block text-graphite">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="annot mt-2 text-redline">
          {error}
        </p>
      )}
    </div>
  );
}
