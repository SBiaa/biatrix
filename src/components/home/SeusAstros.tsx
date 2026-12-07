import Link from "next/link";

const LINHA = "var(--color-linha-noite)";

function Mandala() {
  return (
    <svg
      width="200"
      height="200"
      viewBox="0 0 200 200"
      aria-hidden="true"
      className="size-[150px] shrink-0 lg:mx-auto lg:size-[200px]"
    >
      <circle cx="100" cy="100" r="92" fill="none" stroke={LINHA} strokeWidth="1.5" />
      <circle cx="100" cy="100" r="70" fill="none" stroke={LINHA} strokeWidth="1" />
      <circle cx="100" cy="100" r="30" fill="none" stroke="var(--color-dourado)" strokeWidth="1.5" />
      <path
        d="M100 8V30M100 170V192M8 100H30M170 100H192M35 35L50 50M150 150L165 165M165 35L150 50M50 150L35 165M135 15L127 32M65 185L73 168M185 65L168 73M15 135L32 127M185 135L168 127M15 65L32 73M65 15L73 32M135 185L127 168"
        stroke={LINHA}
        strokeWidth="1"
      />
      <circle cx="100" cy="19" r="4" fill="var(--color-magenta-noite)" />
      <circle cx="160" cy="62" r="3" fill="var(--color-dourado)" />
      <circle cx="58" cy="164" r="3.5" fill="var(--color-lua)" />
      <circle cx="34" cy="78" r="2.5" fill="var(--color-magenta-noite)" />
      <path
        d="M100 82C101 94 106 99 118 100C106 101 101 106 100 118C99 106 94 101 82 100C94 99 99 94 100 82Z"
        fill="var(--color-dourado)"
      />
    </svg>
  );
}

/** Chamada para /mapa-astral, marcada como "Em construção". */
export function SeusAstros() {
  return (
    <section id="astros" className="px-4 py-14 lg:px-6 lg:py-24">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-3xl bg-noite px-6 py-9 text-center text-lua lg:max-w-[960px] lg:flex-row lg:flex-wrap lg:gap-10 lg:rounded-[28px] lg:px-10 lg:py-12 lg:text-left">
        <Mandala />
        <div className="flex flex-col items-center gap-4 self-stretch lg:flex-[1_1_320px] lg:items-start lg:self-auto">
          <span className="rounded-full bg-dourado px-3 py-[5px] text-[11px] uppercase tracking-[0.2em] text-noite lg:text-[12px]">
            Em construção
          </span>
          <h2 className="font-display text-[32px] font-semibold lg:text-[42px]">Descubra seus astros</h2>
          <p className="text-[16px] leading-normal text-lua-suave lg:text-[18px]">
            Veja como estava o céu no dia em que você chegou.
          </p>
          <Link
            href="/mapa-astral"
            className="self-stretch rounded-full border border-linha-noite px-6 py-3.5 text-[16px] text-lua transition-colors duration-fast ease-standard hover:border-lua-suave hover:bg-white/5 lg:self-auto lg:px-[26px] lg:text-[17px]"
          >
            Experimentar
          </Link>
        </div>
      </div>
    </section>
  );
}
