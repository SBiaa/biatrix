import Image from "next/image";

export function NatalChartHero() {
  return (
    <section className="relative overflow-hidden bg-surface-inverse px-6 py-20 text-center sm:py-24">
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
          ✦ Astrologia real, sem achismo
        </p>
        <h1 className="mt-6 font-display text-display-l leading-display text-text-on-inverse italic">
          O seu mapa natal, escrito pelos astros
        </h1>
        <p className="mx-auto mt-4 max-w-md text-body-l leading-body text-mauve-100">
          Informe data, hora e local de nascimento — calculamos as posições planetárias reais do
          seu momento zero.
        </p>
      </div>
    </section>
  );
}
