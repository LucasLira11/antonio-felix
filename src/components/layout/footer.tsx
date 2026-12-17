import Link from "next/link";
import {
  contact,
  emailUrl,
  instagramUrl,
  navigation,
  site,
  whatsappLabel,
  whatsappUrl,
} from "@/content/site";
import { ArrowOut } from "@/components/ui/icons";

/**
 * Rodapé no formato de CARIMBO de prancha técnica:
 * uma tabela de células com título, conteúdo e informações da folha.
 */
export function Footer() {
  const channels = [
    { label: "WhatsApp", value: whatsappLabel(), href: whatsappUrl() },
    { label: "E-mail", value: contact.email, href: emailUrl() },
    { label: "Instagram", value: contact.instagram ? `@${contact.instagram}` : null, href: instagramUrl() },
  ];

  return (
    <footer className="on-dark bg-ink text-paper" aria-labelledby="footer-title">
      <div className="shell pb-8 pt-20 md:pt-28">
        <h2 id="footer-title" className="display-xl mb-14 md:mb-20">
          Antônio <em className="italic">Félix</em>
        </h2>

        <div className="grid grid-cols-2 border-l border-t border-paper/20 md:grid-cols-12">
          <Cell title="Escritório" className="col-span-2 md:col-span-4">
            <p className="text-lg leading-snug">
              {site.name}
              <br />
              <span className="text-fog">{site.discipline}</span>
            </p>
            <p className="annot mt-4 text-fog">
              {contact.location ?? "Localização a informar"}
              {contact.registration && <> · {contact.registration}</>}
            </p>
          </Cell>

          <Cell title="Contato" className="col-span-2 md:col-span-4">
            <ul className="space-y-1.5">
              {channels.map((c) => (
                <li key={c.label} className="flex items-baseline justify-between gap-4">
                  <span className="annot text-fog">{c.label}</span>
                  {c.href && c.value ? (
                    <a
                      href={c.href}
                      className="link-draw truncate text-right"
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <span className="annot text-fog/80">a informar</span>
                  )}
                </li>
              ))}
            </ul>
          </Cell>

          <Cell title="Índice" className="col-span-1 md:col-span-2">
            <ul className="space-y-1.5">
              {navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="group flex items-baseline gap-2">
                    <span className="annot text-fog">{n.sheet}</span>
                    <span className="link-draw">{n.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Cell>

          <Cell title="Folha" className="col-span-1 md:col-span-2">
            <dl className="annot space-y-1.5 text-fog">
              <div className="flex justify-between gap-2">
                <dt>Escala</dt>
                <dd className="text-paper">Variável</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>Data</dt>
                <dd className="text-paper">{site.year}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>Rev.</dt>
                <dd className="text-paper">{site.demoMode ? "Demo" : "01"}</dd>
              </div>
            </dl>
          </Cell>

          <Cell title="Notas" className="col-span-2 md:col-span-12">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <p className="max-w-2xl text-sm text-fog">
                {site.demoMode
                  ? "Versão de demonstração. Projetos, textos e imagens são provisórios e ilustrativos; as fotografias pertencem a seus autores."
                  : `© ${site.year} ${site.name}. Todos os direitos reservados.`}
              </p>
              <Link href="/creditos" className="group annot-lg inline-flex items-center gap-2 text-paper">
                <span className="link-draw">Créditos das imagens</span>
                <ArrowOut className="arrow" />
              </Link>
            </div>
          </Cell>
        </div>

        <p className="annot mt-6 text-fog">
          © {site.year} {site.name}
        </p>
      </div>
    </footer>
  );
}

function Cell({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`border-b border-r border-paper/20 p-4 md:p-5 ${className}`}>
      <p className="annot mb-4 text-redline-lt">{title}</p>
      {children}
    </div>
  );
}
