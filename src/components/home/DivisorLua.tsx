const TINTA = "var(--color-ameixa)";
const FUNDO = "var(--color-creme)";

function Fase({ children, cheia = false }: { children: React.ReactNode; cheia?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cheia ? "size-[22px] lg:size-7" : "size-4 lg:size-5"}
    >
      {children}
    </svg>
  );
}

const contorno = <circle cx="12" cy="12" r="10" fill="none" stroke={TINTA} strokeWidth="1.5" />;

/** Fileira de fases da lua entre o hero e "Como funciona". */
export function DivisorLua() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-3 px-4 pb-2 pt-8 lg:gap-[18px] lg:px-6 lg:pt-12"
    >
      <Fase>{contorno}</Fase>
      <Fase>
        <circle cx="12" cy="12" r="10" fill={TINTA} />
        <circle cx="8" cy="12" r="10" fill={FUNDO} />
        {contorno}
      </Fase>
      <Fase>
        {contorno}
        <path d="M12 2A10 10 0 0 1 12 22Z" fill={TINTA} />
      </Fase>
      <Fase cheia>
        <circle cx="12" cy="12" r="10" fill="var(--color-magenta)" />
      </Fase>
      <Fase>
        {contorno}
        <path d="M12 2A10 10 0 0 0 12 22Z" fill={TINTA} />
      </Fase>
      <Fase>
        <circle cx="12" cy="12" r="10" fill={TINTA} />
        <circle cx="16" cy="12" r="10" fill={FUNDO} />
        {contorno}
      </Fase>
      <Fase>{contorno}</Fase>
    </div>
  );
}
