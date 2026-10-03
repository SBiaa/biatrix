"use client";

import { useMemo, useState } from "react";
import { createBookingAction } from "@/lib/booking/actions";
import type { OpenSlot } from "@/lib/booking/queries";

interface BookingDay {
  date: string;
  slots: OpenSlot[];
}

interface ServiceOption {
  slug: string;
  title: string;
}

interface BookingFlowProps {
  days: BookingDay[];
  serviceOptions: ServiceOption[];
  initialServiceSlug?: string;
}

function formatDayLabel(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const label = new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  }).format(date);
  return label.replace(".", "");
}

function formatTime(time: string): string {
  return time.slice(0, 5);
}

export function BookingFlow({ days, serviceOptions, initialServiceSlug }: BookingFlowProps) {
  const [selectedDate, setSelectedDate] = useState(days[0]?.date ?? null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [serviceSlug, setServiceSlug] = useState(initialServiceSlug ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedSlot, setConfirmedSlot] = useState<OpenSlot | null>(null);

  const slotsForSelectedDate = useMemo(
    () => days.find((day) => day.date === selectedDate)?.slots ?? [],
    [days, selectedDate],
  );

  const selectedSlot = slotsForSelectedDate.find((slot) => slot.id === selectedSlotId) ?? null;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!selectedSlot) return;

    setError(null);
    setIsSubmitting(true);

    const serviceName = serviceOptions.find((s) => s.slug === serviceSlug)?.title;
    const fullNotes = serviceName ? `Serviço: ${serviceName}${notes ? ` — ${notes}` : ""}` : notes;

    const result = await createBookingAction({
      slotId: selectedSlot.id,
      clientName: name,
      clientEmail: email,
      clientPhone: phone,
      notes: fullNotes,
    });

    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? "Não foi possível agendar. Tente outro horário.");
      return;
    }

    setConfirmedSlot(selectedSlot);
  }

  if (confirmedSlot) {
    return (
      <div className="rounded-md border border-border-subtle bg-surface-card p-8 text-center shadow-sm">
        <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-accent-primary">
          ✦ Consulta agendada
        </p>
        <p className="mt-3 font-display text-heading-l text-text-primary">
          {formatDayLabel(confirmedSlot.date)} às {formatTime(confirmedSlot.startTime)}
        </p>
        <p className="mt-3 text-body-m leading-body text-text-secondary">
          Guarde a data! Qualquer detalhe, entro em contato pelo e-mail ou telefone que você
          deixou.
        </p>
      </div>
    );
  }

  if (days.length === 0) {
    return (
      <p className="rounded-md border border-border-subtle bg-surface-card p-6 text-body-m text-text-secondary">
        Nenhum horário disponível no momento. Volte em breve.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {days.map((day) => (
          <button
            key={day.date}
            type="button"
            onClick={() => {
              setSelectedDate(day.date);
              setSelectedSlotId(null);
            }}
            className={`shrink-0 rounded-sm border-[1.5px] px-4 py-2.5 font-body text-body-s font-semibold capitalize transition-colors duration-fast ease-standard ${
              day.date === selectedDate
                ? "border-accent-primary bg-accent-primary text-white"
                : "border-border-default bg-surface-card text-text-primary hover:border-border-focus"
            }`}
          >
            {formatDayLabel(day.date)}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {slotsForSelectedDate.map((slot) => (
          <button
            key={slot.id}
            type="button"
            onClick={() => setSelectedSlotId(slot.id)}
            className={`rounded-full border-[1.5px] px-4 py-2 font-body text-body-s font-semibold transition-colors duration-fast ease-standard ${
              slot.id === selectedSlotId
                ? "border-accent-primary bg-accent-primary text-white"
                : "border-border-default bg-surface-card text-text-primary hover:border-border-focus"
            }`}
          >
            {formatTime(slot.startTime)}
          </button>
        ))}
      </div>

      {selectedSlot && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-md border border-border-subtle bg-surface-card p-6 shadow-sm"
        >
          {serviceOptions.length > 0 && (
            <label className="block">
              <span className="mb-1.5 block text-body-s font-semibold text-text-primary">
                Serviço (opcional)
              </span>
              <select
                value={serviceSlug}
                onChange={(event) => setServiceSlug(event.target.value)}
                className="w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3.5 py-3 font-body text-body-m text-text-primary outline-none transition-colors duration-fast ease-standard focus:border-border-focus"
              >
                <option value="">Não sei ainda</option>
                {serviceOptions.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-body-s font-semibold text-text-primary">
                Nome
              </span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                className="w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3.5 py-3 font-body text-body-m text-text-primary outline-none transition-colors duration-fast ease-standard focus:border-border-focus"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-body-s font-semibold text-text-primary">
                E-mail
              </span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3.5 py-3 font-body text-body-m text-text-primary outline-none transition-colors duration-fast ease-standard focus:border-border-focus"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-body-s font-semibold text-text-primary">
              Telefone / WhatsApp (opcional)
            </span>
            <input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3.5 py-3 font-body text-body-m text-text-primary outline-none transition-colors duration-fast ease-standard focus:border-border-focus"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-body-s font-semibold text-text-primary">
              Observação (opcional)
            </span>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={3}
              className="w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3.5 py-3 font-body text-body-m text-text-primary outline-none transition-colors duration-fast ease-standard focus:border-border-focus"
            />
          </label>

          {error && <p className="text-body-s text-state-danger">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-accent-primary px-6 py-3.5 font-body text-body-m font-semibold text-white transition-all duration-fast ease-standard hover:-translate-y-px hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isSubmitting
              ? "Agendando..."
              : `Confirmar ${formatDayLabel(selectedSlot.date)} às ${formatTime(selectedSlot.startTime)}`}
          </button>
        </form>
      )}
    </div>
  );
}
