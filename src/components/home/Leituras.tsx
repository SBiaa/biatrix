import Link from "next/link";
import { Brilho, Coracao } from "@/components/marca/Simbolos";
import { linkWhatsApp, mensagemLeitura } from "@/lib/content/contact";
import {
  formatarPreco,
  leiturasDestaque,
  type DesenhoLeitura,
  type Leitura,
} from "@/lib/content/leituras";

/** Carta pequena dos cards. No celular 40×66 (36×60 no Panorama); no computador 50×82. */
function Carta({
  cor,
  pequena = false,
  className = "",
  children,
}: {
  cor: "carta" | "magenta" | "magenta-noite";
  pequena?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const fundo = { carta: "bg-carta", magenta: "bg-magenta", "magenta-noite": "bg-magenta-noite" }[cor];
  const tamanho = pequena ? "h-[60px] w-9" : "h-[66px] w-10";
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-md border border-dourado lg:h-[82px] lg:w-[50px] lg:rounded-[7px] ${tamanho} ${fundo} ${className}`}
    >
      {children}
    </div>
  );
}

const simbolo = "size-[18px] lg:size-[22px]";

function Desenho({ tipo }: { tipo: DesenhoLeitura }) {
  if (tipo === "pergunta") {
    return (
      <Carta cor="carta">
        <Brilho size={22} color="var(--color-dourado)" className={simbolo} />
      </Carta>
    );
  }

  if (tipo === "coracao") {
    return (
      <>
        <Carta cor="carta" className="-mr-3 -rotate-[8deg] lg:-mr-2.5">
          <Brilho size={22} color="var(--color-dourado)" className={`hidden lg:block ${simbolo}`} />
        </Carta>
        <Carta cor="magenta" className="rotate-[8deg]">
          <Coracao size={22} color="var(--color-creme)" className={simbolo} />
        </Carta>
      </>
    );
  }

  return (
    <>
      <Carta
        cor="carta"
        pequena
        className="-mr-3 [transform:rotate(-14deg)_translateY(4px)] lg:-mr-3.5 lg:[transform:rotate(-14deg)_translateY(6px)]"
      />
      <Carta cor="magenta-noite" pequena className="relative z-10">
        <Brilho size={22} color="var(--color-noite)" className="size-4 lg:size-[22px]" />
      </Carta>
      <Carta
        cor="carta"
        pequena
        className="-ml-3 [transform:rotate(14deg)_translateY(4px)] lg:-ml-3.5 lg:[transform:rotate(14deg)_translateY(6px)]"
      />
    </>
  );
}

/**
 * No celular o card é horizontal (desenho + título lado a lado, preço + botão embaixo).
 * No computador vira uma coluna centralizada: as linhas usam `lg:contents` e a ordem vem de `lg:order-*`.
 */
function CardLeitura({ leitura }: { leitura: Leitura }) {
  const escuro = Boolean(leitura.destaque);
  const whatsapp = linkWhatsApp(mensagemLeitura(leitura));

  return (
    <article
      className={`flex flex-col gap-3.5 rounded-[22px] px-[22px] py-[26px] lg:items-center lg:gap-4 lg:rounded-3xl lg:px-8 lg:py-9 lg:text-center ${
        escuro ? "bg-noite text-lua" : "border border-papel-borda bg-papel text-ameixa"
      }`}
    >
      {leitura.destaque && (
        <span className="self-start rounded-full bg-magenta-noite px-3 py-[5px] text-[11px] uppercase tracking-[0.18em] text-noite lg:order-2 lg:self-center lg:text-[12px]">
          {leitura.destaque}
        </span>
      )}

      <div className="flex items-center gap-4 lg:contents">
        <div aria-hidden="true" className="flex items-center lg:order-1 lg:h-[90px] lg:justify-center">
          <Desenho tipo={leitura.desenho ?? "panorama"} />
        </div>
        <div className="flex flex-col gap-1 lg:contents">
          <h3 className="font-display text-[26px] font-semibold leading-[1.1] lg:order-3 lg:text-[30px]">
            {leitura.titulo}
          </h3>
          <p
            className={`text-[15px] lg:order-4 lg:grow lg:text-[16px] lg:leading-normal ${
              escuro ? "text-lua-suave" : "text-ameixa-500"
            }`}
          >
            {leitura.resumo}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 lg:contents">
        <p className="font-accent text-[24px] lg:order-5 lg:text-[28px]">{formatarPreco(leitura.preco)}</p>
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Quero essa: ${leitura.titulo}, pelo WhatsApp`}
            className={`rounded-full px-[22px] py-[13px] text-[15px] font-medium transition-all duration-fast ease-standard hover:-translate-y-px hover:brightness-110 lg:order-6 lg:self-stretch lg:px-5 lg:py-[15px] lg:text-[16px] ${
              escuro ? "bg-magenta-noite text-noite" : "bg-ameixa text-creme"
            }`}
          >
            Quero essa
          </a>
        )}
      </div>
    </article>
  );
}

export function Leituras() {
  return (
    <section id="leituras" className="px-4 pb-16 lg:px-6 lg:pb-[104px]">
      <div className="mx-auto flex max-w-xl flex-col gap-5 lg:max-w-content lg:gap-11">
        <h2 className="mb-1 text-center font-display text-[34px] font-semibold text-ameixa lg:mb-0 lg:text-[44px]">
          As leituras
        </h2>
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-3 lg:items-stretch lg:gap-6">
          {leiturasDestaque.map((leitura) => (
            <CardLeitura key={leitura.slug} leitura={leitura} />
          ))}
        </div>
        <Link
          href="/leituras"
          className="self-center text-[16px] font-semibold text-magenta transition-colors duration-fast ease-standard hover:text-ameixa hover:underline"
        >
          Ver catálogo completo →
        </Link>
      </div>
    </section>
  );
}
