import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { HowItWorks } from "@/components/HowItWorks";
import { OrderButtons } from "@/components/OrderButtons";
import { ServiceCard } from "@/components/ServiceCard";
import { getPublishedPosts } from "@/lib/blog/queries";
import { formatPrice, launchPriceNote, services } from "@/lib/content/services";

function formatDate(date: Date | null): string {
  if (!date) return "";
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }).format(date);
}

export default async function Home() {
  const latestPosts = (await getPublishedPosts()).slice(0, 3);

  return (
    <div>
      <HomeHero />

      <section className="mx-auto max-w-content px-6 py-16 sm:py-20">
        <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
          ✦ As tiragens
        </p>
        <h2 className="mt-3 max-w-lg font-display text-display-m leading-heading text-text-primary">
          Um caminho pra cada dúvida
        </h2>
        <p className="mt-3 text-body-s text-text-muted">{launchPriceNote}</p>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.slug}
              eyebrow={service.eyebrow}
              title={service.title}
              description={service.tagline}
              price={formatPrice(service.priceBRL)}
              href="/servicos"
            />
          ))}
        </div>
      </section>

      <section
        id="como-funciona"
        className="border-y border-border-subtle bg-surface-sunken px-6 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-content">
          <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
            ✦ Como funciona
          </p>
          <h2 className="mt-3 font-display text-display-m leading-heading text-text-primary">
            Sem hora marcada. Você ouve quando quiser.
          </h2>
          <div className="mt-10">
            <HowItWorks />
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-content grid-cols-1 items-center gap-8 sm:grid-cols-2">
          <div>
            <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
              ✦ Ferramenta gratuita
            </p>
            <h2 className="mt-3 font-display text-display-m leading-heading text-text-primary">
              Calcule seu mapa astral real
            </h2>
            <p className="mt-4 max-w-md text-body-m leading-body text-text-secondary">
              Data, hora e local de nascimento — sem achismo, com posições planetárias de
              verdade, de graça. Um bom jeito de começar a se conhecer pelos astros.
            </p>
            <Link
              href="/mapa-astral"
              className="mt-6 inline-flex rounded-full border-[1.5px] border-border-strong px-6 py-3 font-body text-body-m font-semibold text-text-primary transition-all duration-fast ease-standard hover:-translate-y-px hover:bg-surface-card"
            >
              Calcular meu mapa
            </Link>
          </div>
        </div>
      </section>

      {latestPosts.length > 0 && (
        <section className="mx-auto max-w-content px-6 py-16 sm:py-20">
          <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
            ✦ Do blog
          </p>
          <h2 className="mt-3 font-display text-display-m leading-heading text-text-primary">
            Palavras sob a lua
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="block rounded-md border border-border-subtle bg-surface-card p-6 shadow-sm transition-all duration-fast ease-standard hover:-translate-y-px hover:shadow-md"
              >
                <p className="text-caption text-text-muted">{formatDate(post.publishedAt)}</p>
                <h3 className="mt-2 font-display text-heading-m text-text-primary">
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="mt-2 text-body-s leading-body text-text-secondary">
                    {post.excerpt}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-content-narrow px-6 py-16 text-center sm:py-20">
        <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
          ✦ Pronta pra ver seu caminho?
        </p>
        <h2 className="mt-3 font-display text-display-m leading-heading text-text-primary italic">
          As cartas já estão na mesa
        </h2>
        <div className="mt-6 flex justify-center">
          <OrderButtons />
        </div>
        <Link
          href="/servicos"
          className="mt-4 inline-block text-body-s font-semibold text-accent-primary hover:underline"
        >
          Ver todas as tiragens →
        </Link>
      </section>
    </div>
  );
}
