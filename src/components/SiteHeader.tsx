import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/servicos", label: "Serviços" },
  { href: "/agendar", label: "Agendar" },
  { href: "/blog", label: "Blog" },
  { href: "/mapa-astral", label: "Mapa Astral" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border-subtle bg-surface-canvas/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-6 py-3">
        <Link href="/">
          <Image
            src="/brand/logo/trixbia-logo-full.png"
            alt="TrixBia"
            width={2793}
            height={2174}
            priority
            className="h-9 w-auto"
          />
        </Link>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-1 font-body text-body-s font-semibold text-text-secondary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors duration-fast ease-standard hover:text-accent-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
