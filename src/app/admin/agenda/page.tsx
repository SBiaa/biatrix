import { AgendaManager } from "@/components/admin/AgendaManager";
import { getUpcomingSlotsWithBookings } from "@/lib/booking/queries";

export default async function AdminAgendaPage() {
  const slots = await getUpcomingSlotsWithBookings();

  return (
    <div className="space-y-6">
      <div>
        <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
          ✦ Agenda
        </p>
        <h1 className="mt-2 font-display text-display-m text-text-primary">
          Horários e agendamentos
        </h1>
      </div>
      <AgendaManager slots={slots} />
    </div>
  );
}
