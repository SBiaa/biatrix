import Image from "next/image";
import Link from "next/link";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-surface-inverse px-6 py-24 text-center sm:py-28">
      <Image
        src="/brand/illustrations/cloud-duo-ink-mauve.png"
        alt=""
        aria-hidden
        width={1490}
        height={318}
        className="pointer-events-none absolute -bottom-4 left-0 w-[55%] max-w-2xl opacity-90"
      />
      <Image
        src="/brand/illustrations/cloud-magenta.png"
        alt=""
        aria-hidden
        width={1000}
        height={318}
        className="pointer-events-none absolute -top-2 -right-10 w-[32%] max-w-md opacity-80"
      />
      <div className="relative mx-auto max-w-content-narrow">
        <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-mauve-100">
          ✦ Tarô · Tradição celta
        </p>
        <h1 className="mt-6 font-display text-display-l leading-display text-text-on-inverse italic">
          Afaste as nuvens da dúvida
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-body-l leading-body text-mauve-100">
          Leituras de tarô em áudio, feitas por uma taróloga e bruxa de tradição celta. As cartas
          são espelho pra você se enxergar e ponte pra traduzir as energias ao seu redor.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/servicos"
            className="rounded-full bg-accent-primary px-6 py-3 font-body text-body-m font-semibold text-white transition-all duration-fast ease-standard hover:-translate-y-px hover:brightness-110"
          >
            Ver tiragens
          </Link>
          <Link
            href="/#como-funciona"
            className="rounded-full border-[1.5px] border-mauve-100 px-6 py-3 font-body text-body-m font-semibold text-text-on-inverse transition-all duration-fast ease-standard hover:-translate-y-px hover:bg-white/5"
          >
            Como funciona
          </Link>
        </div>
      </div>
    </section>
  );
}
