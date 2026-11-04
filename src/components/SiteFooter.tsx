import { Pentagrama } from "@/components/marca/Simbolos";
import { linkInstagram, linkLoja, linkWhatsApp } from "@/lib/content/contact";

export function SiteFooter() {
  const redes = [
    { label: "Instagram", href: linkInstagram() },
    { label: "WhatsApp", href: linkWhatsApp("Oi, Bia! Quero saber mais sobre as leituras.") },
    { label: "Entre Mundos", href: linkLoja() },
  ].filter((rede): rede is { label: string; href: string } => Boolean(rede.href));

  return (
    // pb maior no celular: espaço para o botão fixo "Pedir minha leitura"
    <footer className="bg-noite px-6 pb-[110px] pt-9 text-lua-rodape md:py-12">
      <div className="mx-auto flex max-w-content flex-col items-center gap-[18px] md:flex-row md:justify-between md:gap-6">
        <div className="order-2 flex items-center gap-3 md:order-1">
          <Pentagrama
            size={32}
            color="var(--color-magenta-noite)"
            strokeWidth={6}
            className="hidden md:block"
          />
          <span className="text-[14px] md:text-[15px]">Bia Tarot · Feito sob a lua</span>
        </div>

        {redes.length > 0 && (
          <nav aria-label="Redes" className="order-1 flex flex-wrap justify-center gap-6 md:order-2">
            {redes.map((rede) => (
              <a
                key={rede.label}
                href={rede.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-[15px] text-lua-link transition-colors duration-fast ease-standard hover:text-magenta-noite md:py-0"
              >
                {rede.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </footer>
  );
}
