import { Brilho, LuaCrescente, Pentagrama } from "@/components/marca/Simbolos";

const DOURADO = "var(--color-dourado)";
const CARTA = "var(--color-carta)";

/** Brilhos espalhados pelo fundo: um conjunto para o celular, outro para o computador. */
function BrilhosDeFundo() {
  return (
    <>
      <div className="lg:hidden">
        <Brilho size={16} color={DOURADO} className="absolute left-[22px] top-7" />
        <Brilho size={20} color="var(--color-magenta-noite)" className="absolute right-[26px] top-[60px]" />
        <Brilho size={10} color="var(--color-lua)" className="absolute left-10 top-[230px]" />
      </div>
      <div className="hidden lg:block">
        <Brilho size={22} color={DOURADO} className="absolute left-[8%] top-[60px]" />
        <Brilho size={12} color="var(--color-magenta-noite)" className="absolute left-[42%] top-[180px]" />
        <Brilho size={16} color="var(--color-lua)" className="absolute bottom-[90px] left-[16%]" />
        <Brilho size={26} color="var(--color-magenta-noite)" className="absolute right-[7%] top-[90px]" />
        <Brilho size={14} color={DOURADO} className="absolute bottom-[70px] right-[22%]" />
      </div>
    </>
  );
}

/** Carta virada (costas): pentagrama dourado, com luas só no computador. */
function CartaCostas({ lado }: { lado: "esquerda" | "direita" }) {
  const inclinacao =
    lado === "esquerda"
      ? "[transform:rotate(-14deg)_translateY(14px)] lg:[transform:rotate(-14deg)_translateY(22px)] -mr-[26px] lg:-mr-9"
      : "[transform:rotate(14deg)_translateY(14px)] lg:[transform:rotate(14deg)_translateY(22px)] -ml-[26px] lg:-ml-9";

  return (
    <div
      className={`flex h-40 w-24 items-center justify-center rounded-[10px] border border-dourado bg-carta lg:h-[250px] lg:w-[150px] lg:rounded-[14px] lg:shadow-[0_24px_48px_rgba(0,0,0,0.5)] ${inclinacao}`}
    >
      <div className="flex flex-col items-center justify-center gap-4 lg:h-[228px] lg:w-32 lg:rounded-[9px] lg:border lg:border-linha-noite">
        <span className="hidden lg:block">
          <LuaCrescente size={22} color={DOURADO} fundo={CARTA} lado="esquerda" />
        </span>
        <Pentagrama size={56} color={DOURADO} strokeWidth={3.5} className="size-10 lg:size-14" />
        <span className="hidden lg:block">
          <LuaCrescente size={22} color={DOURADO} fundo={CARTA} lado="direita" />
        </span>
      </div>
    </div>
  );
}

/** A Estrela (XVII), carta central virada para cima. */
function CartaEstrela() {
  return (
    <div className="relative z-10 flex h-[186px] w-28 items-center justify-center rounded-[10px] border border-dourado bg-creme shadow-[0_18px_36px_rgba(0,0,0,0.55)] lg:h-[284px] lg:w-[170px] lg:rounded-[14px] lg:shadow-[0_28px_56px_rgba(0,0,0,0.55)]">
      <div className="flex h-[170px] w-24 flex-col items-center justify-between rounded-[7px] border border-dourado py-2.5 lg:h-[260px] lg:w-[146px] lg:rounded-[9px] lg:py-3.5">
        <span className="font-accent text-[13px] text-ameixa lg:text-[16px]">XVII</span>
        <Brilho size={96} color="var(--color-magenta)" className="size-[60px] lg:size-24" />
        <span className="font-accent text-[10px] tracking-[0.16em] text-ameixa lg:text-[13px] lg:tracking-[0.18em]">
          A ESTRELA
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-noite px-5 pb-14 pt-9 text-lua lg:px-6 lg:pb-28 lg:pt-20"
    >
      <BrilhosDeFundo />

      <div className="relative mx-auto flex max-w-content flex-col items-center gap-[22px] text-center lg:flex-row lg:gap-14 lg:text-left">
        <div className="flex flex-col items-center gap-[22px] lg:flex-[1_1_440px] lg:items-start lg:gap-6">
          <p className="text-[12px] uppercase tracking-[0.26em] text-magenta-noite lg:text-[14px] lg:tracking-[0.28em]">
            Tarô em áudio
          </p>
          <h1 className="font-display text-[38px] font-medium leading-[1.08] lg:text-[clamp(40px,5.4vw,66px)] lg:leading-[1.06]">
            Se tem uma nuvem na sua cabeça, vem conversar comigo.
          </h1>
          <p className="text-[17px] leading-normal text-lua-suave lg:text-[19px]">
            Você pergunta. As cartas respondem. Eu te conto tudo em áudio.
          </p>
          <a
            href="#leituras"
            className="self-stretch rounded-full bg-magenta-noite px-6 py-4 text-[17px] font-medium text-noite transition-all duration-fast ease-standard hover:-translate-y-px hover:brightness-110 lg:mt-2 lg:self-auto lg:px-[30px]"
          >
            Escolher minha leitura
          </a>
        </div>

        {/* Cartas: em cima do texto no celular, à direita no computador */}
        <div
          aria-hidden="true"
          className="order-first flex items-center justify-center pb-2.5 pt-2 lg:order-last lg:flex-[1_1_380px] lg:py-6"
        >
          <CartaCostas lado="esquerda" />
          <CartaEstrela />
          <CartaCostas lado="direita" />
        </div>
      </div>
    </section>
  );
}
