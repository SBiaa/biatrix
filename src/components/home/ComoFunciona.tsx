const ICONE = {
  fill: "none",
  stroke: "var(--color-magenta-noite)",
  strokeWidth: 1.5,
  className: "size-full",
  "aria-hidden": true,
} as const;

const passos = [
  {
    titulo: "Escolha a leitura",
    icone: (
      <svg viewBox="0 0 24 24" strokeLinejoin="round" {...ICONE}>
        <rect x="3" y="5" width="9" height="15" rx="1.5" transform="rotate(-10 7.5 12.5)" />
        <rect x="11" y="4" width="9" height="15" rx="1.5" transform="rotate(8 15.5 11.5)" />
      </svg>
    ),
  },
  {
    titulo: "Mande sua pergunta",
    icone: (
      <svg viewBox="0 0 24 24" strokeLinejoin="round" {...ICONE}>
        <path d="M4 5h16v11H9l-5 4z" />
        <path d="M8 9.5h8M8 12.5h5" />
      </svg>
    ),
  },
  {
    titulo: "Receba em áudio",
    icone: (
      <svg viewBox="0 0 24 24" strokeLinecap="round" {...ICONE}>
        <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />
      </svg>
    ),
  },
];

export function ComoFunciona() {
  return (
    <section id="como" className="px-5 pb-14 pt-8 lg:px-6 lg:pb-[88px] lg:pt-14">
      <div className="mx-auto flex max-w-xl flex-col gap-6 lg:max-w-content lg:gap-11">
        <h2 className="text-center font-display text-[34px] font-semibold text-ameixa lg:text-[44px]">
          Como funciona
        </h2>
        <ol className="flex flex-col gap-6 lg:grid lg:grid-cols-3">
          {passos.map((passo) => (
            <li
              key={passo.titulo}
              className="flex items-center gap-4 lg:flex-col lg:gap-3.5 lg:text-center"
            >
              <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-noite lg:size-[88px]">
                <span className="size-[30px] lg:size-10">{passo.icone}</span>
              </span>
              <h3 className="text-[18px] font-medium text-ameixa lg:text-[20px]">{passo.titulo}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
