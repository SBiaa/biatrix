import type { Metadata } from "next";
import { HowItWorks } from "@/components/HowItWorks";
import { OrderButtons } from "@/components/OrderButtons";
import { formatPrice, launchPriceNote, services } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Tiragens",
  description:
    "Três tiragens de tarô em áudio: Uma Pergunta ao Universo, Leitura do Coração e Panorama.",
};

export default function ServicosPage() {
  return (
    <div className="mx-auto max-w-content-narrow px-6 py-16 sm:py-20">
      <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
        ✦ Tiragens
      </p>
      <h1 className="mt-3 font-display text-display-m leading-heading text-text-primary">
        Escolha a leitura que combina com a sua dúvida
      </h1>
      <p className="mt-4 max-w-md text-body-l leading-body text-text-secondary">
        Todas chegam em áudio gravado, pra você ouvir quando quiser e quantas vezes quiser.
      </p>
      <p className="mt-2 text-body-s text-text-muted">{launchPriceNote}</p>

      <div className="mt-12 space-y-6">
        {services.map((service) => (
          <div
            key={service.slug}
            className={`rounded-md border bg-surface-card p-6 shadow-sm sm:p-8 ${
              service.featured ? "border-accent-primary" : "border-border-subtle"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-ink-100 px-3 py-1 font-accent text-caption uppercase tracking-eyebrow text-ink-950">
                {service.eyebrow}
              </span>
              <span className="font-display text-heading-l text-accent-primary">
                {formatPrice(service.priceBRL)}
              </span>
            </div>
            <h2 className="mt-4 font-display text-heading-l text-text-primary">{service.title}</h2>
            <p className="mt-1 font-display text-heading-s italic text-text-secondary">
              {service.tagline}
            </p>
            <p className="mt-3 text-body-m leading-body text-text-secondary">
              {service.description}
            </p>
            <p className="mt-3 text-body-m leading-body text-text-primary">
              <span className="font-semibold">O que você recebe:</span> {service.whatYouGet}
            </p>
            <p className="mt-3 text-body-s text-text-muted">
              {service.cards} · {service.audioDuration}
            </p>
            <div className="mt-5">
              <OrderButtons serviceTitle={service.title} />
            </div>
          </div>
        ))}
      </div>

      <section className="mt-16">
        <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
          ✦ Como funciona
        </p>
        <div className="mt-6">
          <HowItWorks />
        </div>
      </section>
    </div>
  );
}
