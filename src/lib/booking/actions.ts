"use server";

import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { availabilitySlots, bookings } from "@/db/schema";

export interface CreateBookingInput {
  slotId: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  notes?: string;
}

export interface CreateBookingResult {
  ok: boolean;
  error?: string;
}

export async function createBookingAction(
  input: CreateBookingInput,
): Promise<CreateBookingResult> {
  const clientName = input.clientName.trim();
  const clientEmail = input.clientEmail.trim();

  if (!input.slotId || !clientName || !clientEmail) {
    return { ok: false, error: "Preencha nome e e-mail." };
  }

  const db = getDb();

  // Atomic claim: only succeeds if the slot is still open, so two people
  // can't book the same slot at the same time.
  const claimed = await db
    .update(availabilitySlots)
    .set({ status: "booked" })
    .where(and(eq(availabilitySlots.id, input.slotId), eq(availabilitySlots.status, "open")))
    .returning({ id: availabilitySlots.id });

  if (claimed.length === 0) {
    return {
      ok: false,
      error: "Esse horário acabou de ser reservado por outra pessoa. Escolha outro horário.",
    };
  }

  await db.insert(bookings).values({
    slotId: input.slotId,
    clientName,
    clientEmail,
    clientPhone: input.clientPhone?.trim() || null,
    notes: input.notes?.trim() || null,
  });

  return { ok: true };
}
