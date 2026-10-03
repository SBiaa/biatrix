"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { cancelSlotAction, createAvailabilitySlotAction } from "@/lib/booking/admin-actions";
import type { SlotWithBooking } from "@/lib/booking/queries";

const statusLabels: Record<string, string> = {
  open: "Livre",
  booked: "Reservado",
  cancelled: "Cancelado",
};

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  }).format(new Date(year, month - 1, day));
}

export function AgendaManager({ slots }: { slots: SlotWithBooking[] }) {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  async function handleAddSlot(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const result = await createAvailabilitySlotAction({ date, startTime, endTime });

    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? "Não foi possível criar o horário.");
      return;
    }

    setStartTime("");
    setEndTime("");
    router.refresh();
  }

  async function handleCancel(slotId: string) {
    setCancellingId(slotId);
    await cancelSlotAction(slotId);
    setCancellingId(null);
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleAddSlot}
        className="grid grid-cols-1 items-end gap-4 rounded-md border border-border-subtle bg-surface-card p-6 shadow-sm sm:grid-cols-4"
      >
        <label className="block">
          <span className="mb-1.5 block text-body-s font-semibold text-text-primary">Data</span>
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
            className="w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3 py-2.5 font-body text-body-s text-text-primary outline-none focus:border-border-focus"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-body-s font-semibold text-text-primary">Início</span>
          <input
            type="time"
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
            required
            className="w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3 py-2.5 font-body text-body-s text-text-primary outline-none focus:border-border-focus"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-body-s font-semibold text-text-primary">Fim</span>
          <input
            type="time"
            value={endTime}
            onChange={(event) => setEndTime(event.target.value)}
            required
            className="w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3 py-2.5 font-body text-body-s text-text-primary outline-none focus:border-border-focus"
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-accent-primary px-5 py-2.5 font-body text-body-s font-semibold text-white transition-all duration-fast ease-standard hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isSubmitting ? "Adicionando..." : "Adicionar horário"}
        </button>
        {error && <p className="text-body-s text-state-danger sm:col-span-4">{error}</p>}
      </form>

      <div className="overflow-x-auto rounded-md border border-border-subtle bg-surface-card shadow-sm">
        <table className="min-w-full divide-y divide-border-subtle text-body-s">
          <thead className="bg-surface-sunken">
            <tr>
              <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Data</th>
              <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Horário</th>
              <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Status</th>
              <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Cliente</th>
              <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Contato</th>
              <th className="px-4 py-2.5 text-left font-semibold text-text-secondary"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {slots.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-text-muted">
                  Nenhum horário cadastrado ainda.
                </td>
              </tr>
            )}
            {slots.map((slot) => (
              <tr key={slot.id}>
                <td className="px-4 py-2.5 text-text-primary">{formatDate(slot.date)}</td>
                <td className="px-4 py-2.5 text-text-secondary">
                  {slot.startTime.slice(0, 5)}–{slot.endTime.slice(0, 5)}
                </td>
                <td className="px-4 py-2.5">
                  <span
                    className={
                      slot.status === "open"
                        ? "text-state-success"
                        : slot.status === "booked"
                          ? "text-accent-primary"
                          : "text-text-muted"
                    }
                  >
                    {statusLabels[slot.status]}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-text-secondary">
                  {slot.booking?.clientName ?? "—"}
                </td>
                <td className="px-4 py-2.5 text-text-secondary">
                  {slot.booking ? (
                    <>
                      {slot.booking.clientEmail}
                      {slot.booking.clientPhone ? ` · ${slot.booking.clientPhone}` : ""}
                    </>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="px-4 py-2.5 text-right">
                  {slot.status !== "cancelled" && (
                    <button
                      type="button"
                      onClick={() => handleCancel(slot.id)}
                      disabled={cancellingId === slot.id}
                      className="text-body-s font-semibold text-state-danger hover:underline disabled:opacity-45"
                    >
                      {slot.status === "open" ? "Remover" : "Cancelar"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
