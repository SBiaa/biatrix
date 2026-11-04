"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";

export interface ItemMenu {
  href: string;
  label: string;
}

/** Botão de menu e lista de links, só no celular (abaixo de md). */
export function MenuCelular({ itens }: { itens: ItemMenu[] }) {
  const [aberto, setAberto] = useState(false);
  const idLista = useId();

  useEffect(() => {
    if (!aberto) return;
    const fecharComEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", fecharComEsc);
    return () => window.removeEventListener("keydown", fecharComEsc);
  }, [aberto]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        aria-expanded={aberto}
        aria-controls={idLista}
        onClick={() => setAberto((valor) => !valor)}
        className="flex size-11 items-center justify-center rounded-xl border border-linha-noite"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-lua)"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {aberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
        </svg>
      </button>

      <nav
        id={idLista}
        aria-label="Principal"
        hidden={!aberto}
        className="absolute inset-x-0 top-full z-30 border-t border-linha-noite bg-noite px-4 pb-5 pt-2 shadow-lg"
      >
        <ul className="flex flex-col">
          {itens.map((item) => (
            <li key={item.href + item.label}>
              <Link
                href={item.href}
                onClick={() => setAberto(false)}
                className="flex min-h-12 items-center text-[17px] text-lua-link"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
