import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { DemoBanner } from "@/components/layout/demo-banner";
import { SkipLink } from "@/components/layout/skip-link";
import { WhatsappFloat } from "@/components/layout/whatsapp-float";
import { contact, instagramUrl, site } from "@/content/site";
import { services } from "@/content/services";
import { about } from "@/content/about";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.discipline} em ${site.place}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: `${site.name} — ${site.discipline} em ${site.place}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.discipline} em ${site.place}`,
    description: site.description,
  },
  robots: site.demoMode
    ? { index: false, follow: true } // não indexar enquanto o conteúdo for demonstrativo
    : { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#ededea",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    url: siteUrl,
    ...(about.portrait && { image: `${siteUrl}${about.portrait.src}` }),
    ...(contact.email && { email: contact.email }),
    ...(contact.whatsapp && { telephone: `+${contact.whatsapp}` }),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rio de Janeiro",
      addressRegion: "RJ",
      addressCountry: "BR",
      ...(contact.address ? { streetAddress: contact.address } : {}),
    },
    areaServed: { "@type": "City", name: "Rio de Janeiro", containedInPlace: { "@type": "State", name: "Rio de Janeiro" } },
    knowsAbout: services.map((s) => s.title),
    ...(instagramUrl() && { sameAs: [instagramUrl()] }),
  };

  return (
    <html
      lang="pt-BR"
      className={`no-js ${display.variable} ${sans.variable} ${mono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          // remove a classe no-js antes da pintura: as animações de entrada só valem com JS
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }}
        />
      </head>
      <body className="flex min-h-svh flex-col">
        <SkipLink />
        <DemoBanner />
        <Header />
        <main id="conteudo" className="flex-1 focus:outline-none" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <WhatsappFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
