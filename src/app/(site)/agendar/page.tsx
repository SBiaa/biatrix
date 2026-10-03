import type { Metadata } from "next";
import { BookingFlow } from "@/components/BookingFlow";
import { getOpenSlotsGroupedByDate } from "@/lib/booking/queries";
import { getServiceBySlug, services } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Agendar consulta",
  description: "Escolha um horário livre e agende sua consulta com a TrixBia.",
};

export default async function AgendarPage({
  searchParams,
}: {
  searchParams: Promise<{ servico?: string }>;
}) {
  const { servico } = await searchParams;
  const grouped = await getOpenSlotsGroupedByDate();
  const days = Array.from(grouped.entries()).map(([date, slots]) => ({ date, slots }));
  const selectedService = servico ? getServiceBySlug(servico) : undefined;

  return (
    <div className="mx-auto max-w-content-narrow px-6 py-16 sm:py-20">
      <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
        ✦ Agendar
      </p>
      <h1 className="mt-3 font-display text-display-m leading-heading text-text-primary">
        Escolha seu horário
      </h1>
      <p className="mt-4 max-w-md text-body-l leading-body text-text-secondary">
        Veja os horários livres abaixo e reserve o seu. A confirmação é na hora.
      </p>

      <div className="mt-10">
        <BookingFlow
          days={days}
          serviceOptions={services.map((s) => ({ slug: s.slug, title: s.title }))}
          initialServiceSlug={selectedService?.slug}
        />
      </div>
    </div>
  );
}
