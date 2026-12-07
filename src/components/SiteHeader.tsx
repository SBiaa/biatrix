import Link from "next/link";
import { Logo } from "@/components/marca/Logo";
import { MenuCelular } from "@/components/MenuCelular";

const links = [
  { href: "/#leituras", label: "Leituras" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#astros", label: "Seus astros" },
];

export function SiteHeader() {
  return (
    <header className="relative bg-noite px-4 py-3.5 md:px-6 md:py-5">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4">
        <Link href="/" aria-label="Bia Tarot, página inicial">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-x-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[16px] text-lua-link transition-colors duration-fast ease-standard hover:text-magenta-noite"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#leituras"
            className="rounded-full bg-magenta-noite px-[22px] py-3 text-[16px] font-medium text-noite transition-all duration-fast ease-standard hover:-translate-y-px hover:brightness-110"
          >
            Pedir leitura
          </Link>
        </nav>

        <MenuCelular itens={[...links, { href: "/#leituras", label: "Pedir leitura" }]} />
      </div>
    </header>
  );
}
