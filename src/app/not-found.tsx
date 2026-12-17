import Link from "next/link";
import { LevelLine } from "@/components/ui/annotations";
import { ArrowLeft } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70svh] flex-col justify-center py-24">
      <p className="annot text-redline">Erro 404 — página não encontrada</p>
      <h1 className="display-xxl mt-6">
        −4,04
      </h1>
      <LevelLine label="Página inexistente" className="mt-4" />
      <p className="mt-8 max-w-[40ch] text-graphite">
        Esta página não existe ou mudou de endereço. Volte ao início ou veja os projetos.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/" className="btn group">
          <ArrowLeft /> Início
        </Link>
        <Link href="/projetos" className="group annot-lg inline-flex items-center px-2 py-4">
          <span className="link-draw">Projetos</span>
        </Link>
      </div>
    </section>
  );
}
