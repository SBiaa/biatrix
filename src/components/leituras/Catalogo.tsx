import Link from "next/link";
import { CardCatalogo } from "@/components/leituras/CardCatalogo";
import { leituras } from "@/lib/content/leituras";

export function Catalogo() {
  return (
    <>
      <section className="bg-noite px-5 pb-12 pt-9 text-center text-lua lg:px-6 lg:pb-16 lg:pt-16">
        <div className="mx-auto max-w-xl lg:max-w-content-narrow">
          <Link
            href="/"
            className="text-[14px] text-lua-link transition-colors duration-fast ease-standard hover:text-magenta-noite"
          >
            ← Voltar pra home
          </Link>
          <p className="mt-4 text-[12px] uppercase tracking-[0.26em] text-magenta-noite lg:text-[14px] lg:tracking-[0.28em]">
            Catálogo completo
          </p>
          <h1 className="mt-3 font-display text-[32px] font-semibold leading-[1.1] lg:text-[46px]">
            Todas as leituras, numa página só
          </h1>
          <p className="mt-3 text-[16px] text-lua-suave lg:text-[18px]">
            Da pergunta rápida até o Mapa do Ano. Escolha a sua e chame no WhatsApp.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 lg:px-6 lg:py-16">
        <div className="mx-auto flex max-w-xl flex-col gap-5 lg:max-w-[760px] lg:gap-6">
          {leituras.map((leitura) => (
            <CardCatalogo key={leitura.slug} leitura={leitura} />
          ))}
        </div>
      </section>
    </>
  );
}
