"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { contact, emailUrl, instagramUrl, navigation, site, whatsappUrl } from "@/content/site";
import { cn } from "@/lib/cn";
import { Close } from "@/components/ui/icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // Fecha o menu ao navegar
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Esconde o cabeçalho ao rolar para baixo; mostra ao rolar para cima
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        setHidden(y > 240 && y > lastY + 4 ? true : y < lastY - 4 ? false : (h) => h);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  // Menu aberto: trava a rolagem, Esc fecha, foco fica dentro do menu
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const menu = menuRef.current;
    const focusables = () =>
      Array.from(menu?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
      if (e.key === "Tab") {
        const list = [buttonRef.current!, ...focusables()];
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const channels = [
    { label: "WhatsApp", href: whatsappUrl() },
    { label: "E-mail", href: emailUrl() },
    { label: "Instagram", href: instagramUrl() },
  ].filter((c): c is { label: string; href: string } => Boolean(c.href));

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-arch)]",
          open ? "bg-transparent" : "bg-paper/95 backdrop-blur-[6px]",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          scrolled && !open ? "border-b border-ink/10" : "border-b border-transparent",
        )}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link
            href="/"
            className={cn("group relative z-50 flex items-baseline gap-3", open && "text-paper")}
            aria-label={`${site.name} — página inicial`}
          >
            <span className="display text-[1.65rem] leading-none tracking-[-0.03em]">
              Antônio <em className="italic">Félix</em>
            </span>
            <span className="annot hidden text-graphite sm:inline" aria-hidden="true">
              / {site.discipline}
            </span>
          </Link>

          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-8 lg:gap-12">
              {navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group annot-lg flex items-baseline gap-2"
                    >
                      <span className={cn("text-[0.625rem]", active ? "text-redline" : "text-graphite")}>
                        {item.sheet}
                      </span>
                      <span className="link-draw">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={buttonRef}
            type="button"
            className={cn(
              "annot-lg relative z-50 -mr-2 flex items-center gap-3 px-2 py-3 md:hidden",
              open && "text-paper",
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span>{open ? "Fechar" : "Menu"}</span>
            {open ? (
              <Close className="h-3.5 w-3.5" />
            ) : (
              <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
                <span className="block h-px w-full bg-current" />
                <span className="block h-px w-3/5 self-end bg-current" />
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Menu mobile em tela cheia */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="on-dark fixed inset-0 z-30 flex flex-col bg-ink text-paper md:hidden"
      >
        <nav aria-label="Principal (celular)" className="shell flex flex-1 flex-col justify-center pt-[var(--header-h)]">
          <ul className="border-t border-paper/15">
            {navigation.map((item, i) => (
              <li
                key={item.href}
                className="border-b border-paper/15"
                style={{ animation: open ? `fade-up 0.7s var(--ease-out-soft) ${80 + i * 60}ms both` : undefined }}
              >
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-baseline justify-between py-5"
                >
                  <span className="display text-[clamp(2.75rem,13vw,4.5rem)] leading-none">{item.label}</span>
                  <span className={cn("annot", isActive(item.href) ? "text-redline-lt" : "text-fog")}>
                    Folha {item.sheet}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="shell flex flex-wrap items-end justify-between gap-4 pb-8 pt-6">
          {channels.length > 0 ? (
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {channels.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="annot-lg link-draw" target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="annot text-fog">Canais de contato a informar</p>
          )}
          {contact.location && <p className="annot text-fog">{contact.location}</p>}
        </div>
      </div>
    </>
  );
}
