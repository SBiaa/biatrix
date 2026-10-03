import Link from "next/link";
import { getUpcomingSlotsWithBookings } from "@/lib/booking/queries";

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  }).format(new Date(year, month - 1, day));
}

export default async function AdminDashboardPage() {
  const slots = await getUpcomingSlotsWithBookings();
  const upcomingBookings = slots.filter((slot) => slot.status === "booked").slice(0, 5);
  const openCount = slots.filter((slot) => slot.status === "open").length;

  return (
    <div className="space-y-8">
      <div>
        <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
          ✦ Painel
        </p>
        <h1 className="mt-2 font-display text-display-m text-text-primary">Visão geral</h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-md border border-border-subtle bg-surface-card p-6 shadow-sm">
          <p className="text-body-s text-text-muted">Horários livres cadastrados</p>
          <p className="mt-1 font-display text-display-m text-text-primary">{openCount}</p>
          <Link
            href="/admin/agenda"
            className="mt-3 inline-block text-body-s font-semibold text-accent-primary hover:underline"
          >
            Gerenciar agenda →
          </Link>
        </div>
        <div className="rounded-md border border-border-subtle bg-surface-card p-6 shadow-sm">
          <p className="text-body-s text-text-muted">Próximas consultas agendadas</p>
          <p className="mt-1 font-display text-display-m text-text-primary">
            {upcomingBookings.length}
          </p>
          <Link
            href="/admin/blog"
            className="mt-3 inline-block text-body-s font-semibold text-accent-primary hover:underline"
          >
            Gerenciar blog →
          </Link>
        </div>
      </div>

      <div>
        <h2 className="font-display text-heading-m text-text-primary">Próximas consultas</h2>
        {upcomingBookings.length === 0 ? (
          <p className="mt-3 text-body-s text-text-muted">Nenhuma consulta agendada ainda.</p>
        ) : (
          <ul className="mt-4 divide-y divide-border-subtle rounded-md border border-border-subtle bg-surface-card shadow-sm">
            {upcomingBookings.map((slot) => (
              <li key={slot.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="text-body-s font-semibold text-text-primary">
                    {formatDate(slot.date)} · {slot.startTime.slice(0, 5)}
                  </p>
                  <p className="text-body-s text-text-secondary">{slot.booking?.clientName}</p>
                </div>
                <p className="text-body-s text-text-muted">{slot.booking?.clientEmail}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
