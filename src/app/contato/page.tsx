import type { Metadata } from "next";
import { Page } from "@/components/layout/page";
import { ContactForm } from "@/components/contact/contact-form";
import { LevelLine, Provisional, SectionLabel } from "@/components/ui/annotations";
import { ArrowOut } from "@/components/ui/icons";
import {
  contact,
  emailUrl,
  instagramUrl,
  site,
  whatsappLabel,
  whatsappUrl,
} from "@/content/site";
import { isContactFormEnabled } from "@/lib/contact-config";

export const metadata: Metadata = {
  title: "Contato",
  description: `Fale com ${site.name}: WhatsApp, e-mail e Instagram.`,
  alternates: { canonical: "/contato" },
};

export default function ContactPage() {
  const channels = [
    { label: "WhatsApp", value: whatsappLabel(), href: whatsappUrl(), external: true },
    { label: "E-mail", value: contact.email, href: emailUrl(), external: false },
    { label: "Instagram", value: contact.instagram ? `@${contact.instagram}` : null, href: instagramUrl(), external: true },
    { label: "Localização", value: contact.address ?? contact.location, href: null, external: false },
  ];
  const missing = channels.some((c) => !c.value);
  const formEnabled = isContactFormEnabled();

  return (
    <Page>
      <section aria-labelledby="contact-title" className="shell pb-[var(--section)] pt-12 md:pt-20">
        <SectionLabel index="04" className="mb-6">Contato</SectionLabel>
        <h1 id="contact-title" className="display-xl max-w-[12ch]">
          Vamos <em className="italic">conversar</em>
        </h1>
        <LevelLine className="mt-8" />

        <div className="grid-12 mt-16 gap-y-20 md:mt-24">
          {/* Canais diretos */}
          <div className="col-span-12 md:col-span-5">
            <h2 className="annot mb-6 text-graphite">Canais diretos</h2>
            <ul className="border-t border-ink">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-ink/15">
                  {c.href && c.value ? (
                    <a
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                      className="group grid grid-cols-[7rem_1fr_auto] items-baseline gap-4 py-6"
                    >
                      <span className="annot text-graphite">{c.label}</span>
                      <span className="truncate text-[clamp(1.125rem,1.8vw,1.5rem)]">
                        <span className="link-draw">{c.value}</span>
                      </span>
                      <ArrowOut className="arrow text-redline" />
                      {c.external && <span className="sr-only">(abre em nova aba)</span>}
                    </a>
                  ) : c.value ? (
                    <div className="grid grid-cols-[7rem_1fr] items-baseline gap-4 py-6">
                      <span className="annot text-graphite">{c.label}</span>
                      <span className="text-[clamp(1.125rem,1.8vw,1.5rem)]">{c.value}</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-[7rem_1fr] items-baseline gap-4 py-6">
                      <span className="annot text-graphite">{c.label}</span>
                      <span className="annot text-graphite/80">A informar</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            {missing && site.demoMode && (
              <p className="mt-6 text-sm text-graphite">
                <Provisional label="Dados pendentes" className="mr-2" />
                Os canais aparecem como links assim que forem informados em <code className="annot">src/content/site.ts</code>.
              </p>
            )}
          </div>

          {/* Formulário */}
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <h2 className="annot mb-6 text-graphite">Escreva uma mensagem</h2>
            {formEnabled ? (
              <ContactForm />
            ) : (
              <div className="photo-slot flex min-h-[20rem] items-end p-6">
                <div className="max-w-sm bg-paper-deep p-4">
                  <p className="annot text-redline">Formulário inativo</p>
                  <p className="mt-2 text-sm text-graphite">
                    O formulário é exibido automaticamente quando o envio de e-mails estiver configurado
                    (variáveis <code className="annot">RESEND_API_KEY</code> e <code className="annot">CONTACT_TO_EMAIL</code>). Até lá, use os canais diretos.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </Page>
  );
}
