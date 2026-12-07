import { linkWhatsApp, mensagemLeitura } from "@/lib/content/contact";
import { formatarPreco, type Leitura } from "@/lib/content/leituras";

export function CardCatalogo({ leitura }: { leitura: Leitura }) {
  const whatsapp = linkWhatsApp(mensagemLeitura(leitura));
  const cigano = leitura.baralho === "cigano";

  return (
    <article className="rounded-3xl border border-papel-borda bg-papel p-6 text-ameixa lg:p-8">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div>
          <h2 className="font-display text-[26px] font-semibold leading-[1.1] lg:text-[28px]">
            {leitura.titulo}
          </h2>
          <p className="mt-2 text-[15px] text-ameixa-500 lg:text-[16px]">{leitura.resumo}</p>
        </div>
        <p className="shrink-0 font-accent text-[26px] text-magenta lg:text-[28px]">
          {formatarPreco(leitura.preco)}
        </p>
      </div>

      {(leitura.destaque || cigano) && (
        <div className="mt-3 flex flex-wrap gap-2">
          {leitura.destaque && (
            <span className="rounded-full bg-magenta-noite px-3 py-[5px] text-[11px] uppercase tracking-[0.18em] text-noite">
              {leitura.destaque}
            </span>
          )}
          {cigano && (
            <span className="rounded-full border border-dourado px-3 py-[5px] text-[11px] uppercase tracking-[0.18em] text-ameixa-700">
              Baralho cigano, não tarô
            </span>
          )}
        </div>
      )}

      {leitura.descricao && (
        <p className="mt-4 text-[15px] leading-normal text-ameixa-700 lg:text-[16px]">
          {leitura.descricao}
        </p>
      )}

      <p className="mt-4 text-[13px] uppercase tracking-[0.1em] text-ameixa-500">
        {leitura.cartas}
        {leitura.duracaoAudio ? ` · ${leitura.duracaoAudio}` : ""}
      </p>

      {leitura.posicoes && leitura.posicoes.length > 0 && (
        <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1.5 text-[14px] text-ameixa-700 sm:grid-cols-2 lg:text-[15px]">
          {leitura.posicoes.map((posicao) => (
            <li key={posicao} className="flex gap-2">
              <span aria-hidden="true" className="text-magenta">
                •
              </span>
              {posicao}
            </li>
          ))}
        </ul>
      )}

      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Quero essa: ${leitura.titulo}, pelo WhatsApp`}
          className="mt-6 inline-flex rounded-full bg-ameixa px-6 py-3 text-[15px] font-medium text-creme transition-all duration-fast ease-standard hover:-translate-y-px hover:brightness-110 lg:text-[16px]"
        >
          Quero essa
        </a>
      )}
    </article>
  );
}
