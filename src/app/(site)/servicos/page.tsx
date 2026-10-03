import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Serviços",
  description: "Leituras de tarô, mapa astral comentado e rituais personalizados com a TrixBia.",
};

export default function ServicosPage() {
  return (
    <div className="mx-auto max-w-content-narrow px-6 py-16 sm:py-20">
      <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
        ✦ Serviços
      </p>
      <h1 className="mt-3 font-display text-display-m leading-heading text-text-primary">
        Um caminho pra cada pergunta
      </h1>
      <p className="mt-4 max-w-md text-body-l leading-body text-text-secondary">
        Consultas individuais, feitas pro seu momento — não uma fórmula pronta.
      </p>

      <div className="mt-12 space-y-6">
        {services.map((service) => (
          <div
            key={service.slug}
            className="rounded-md border border-border-subtle bg-surface-card p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-ink-100 px-3 py-1 font-accent text-caption uppercase tracking-eyebrow text-ink-950">
                {service.eyebrow}
              </span>
              <span className="text-body-s text-text-muted">{service.durationLabel}</span>
            </div>
            <h2 className="mt-4 font-display text-heading-l text-text-primary">
              {service.title}
            </h2>
            <p className="mt-2 text-body-m leading-body text-text-secondary">
              {service.description}
            </p>
            <Link
              href={`/agendar?servico=${service.slug}`}
              className="mt-5 inline-flex rounded-full bg-accent-primary px-5 py-2.5 font-body text-body-s font-semibold text-white transition-all duration-fast ease-standard hover:-translate-y-px hover:brightness-110"
            >
              Agendar {service.title.toLowerCase()}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
