import { linkLoja } from "@/lib/content/contact";

function Diario() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--color-ameixa-claro)"
      strokeWidth="1.2"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-11 shrink-0 lg:size-14"
    >
      <path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z" />
      <path d="M5 19a2 2 0 0 1 2-2h12" />
      <path
        d="M12 7.5c.4 2 1 2.6 3 3-2 .4-2.6 1-3 3-.4-2-1-2.6-3-3 2-.4 2.6-1 3-3z"
        fill="var(--color-ameixa-claro)"
      />
    </svg>
  );
}

/** Faixa da loja Entre Mundos. O botão só aparece com o link preenchido em src/config/contato.ts. */
export function EntreMundos() {
  const loja = linkLoja();

  return (
    <section className="bg-ameixa px-6 py-10 text-creme lg:py-14">
      <div className="mx-auto flex max-w-content flex-col items-center gap-3.5 text-center lg:flex-row lg:flex-wrap lg:justify-between lg:gap-6 lg:text-left">
        <div className="flex flex-col items-center gap-3.5 lg:flex-[1_1_360px] lg:flex-row lg:gap-5">
          <Diario />
          <div className="flex flex-col gap-3.5 lg:gap-1.5">
            <h2 className="font-accent text-[24px] tracking-[0.06em] lg:text-[28px]">Entre Mundos</h2>
            <p className="text-[16px] text-ameixa-claro lg:text-[17px]">
              Diários e planners de bruxa, feitos por mim.
            </p>
          </div>
        </div>
        {loja && (
          <a
            href={loja}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-ameixa-borda px-[26px] py-3.5 text-[16px] transition-colors duration-fast ease-standard hover:bg-white/5 lg:px-7 lg:py-[15px] lg:text-[17px]"
          >
            Conhecer a loja
          </a>
        )}
      </div>
    </section>
  );
}
