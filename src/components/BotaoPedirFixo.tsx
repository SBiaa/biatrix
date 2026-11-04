import Link from "next/link";

/** Botão preso no rodapé da tela, só no celular. No computador o header já tem "Pedir leitura". */
export function BotaoPedirFixo() {
  return (
    <Link
      href="/#leituras"
      className="fixed inset-x-4 bottom-[calc(24px+env(safe-area-inset-bottom))] z-40 flex items-center justify-center gap-2.5 rounded-full bg-magenta-noite px-5 py-[15px] text-[16px] font-medium text-noite shadow-[0_10px_30px_rgba(21,13,32,0.45)] md:hidden"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 5h16v11H9l-5 4z" />
      </svg>
      Pedir minha leitura
    </Link>
  );
}
