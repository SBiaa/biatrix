"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { availabilitySlots } from "@/db/schema";

export interface CreateSlotInput {
  date: string;
  startTime: string;
  endTime: string;
}

export interface SlotActionResult {
  ok: boolean;
  error?: string;
}

export async function createAvailabilitySlotAction(
  input: CreateSlotInput,
): Promise<SlotActionResult> {
  if (!input.date || !input.startTime || !input.endTime) {
    return { ok: false, error: "Preencha data, início e fim." };
  }
  if (input.endTime <= input.startTime) {
    return { ok: false, error: "O horário de término deve ser depois do início." };
  }

  const db = getDb();
  await db.insert(availabilitySlots).values({
    date: input.date,
    startTime: input.startTime,
    endTime: input.endTime,
    status: "open",
  });

  revalidatePath("/admin/agenda");
  revalidatePath("/agendar");
  return { ok: true };
}

/**
 * An open slot is removed outright; a booked slot is marked cancelled so
 * the booking record (client contact info) stays visible in the admin.
 */
export async function cancelSlotAction(slotId: string): Promise<SlotActionResult> {
  const db = getDb();
  const [slot] = await db
    .select({ status: availabilitySlots.status })
    .from(availabilitySlots)
    .where(eq(availabilitySlots.id, slotId))
    .limit(1);

  if (!slot) return { ok: false, error: "Horário não encontrado." };

  if (slot.status === "open") {
    await db.delete(availabilitySlots).where(eq(availabilitySlots.id, slotId));
  } else {
    await db
      .update(availabilitySlots)
      .set({ status: "cancelled" })
      .where(eq(availabilitySlots.id, slotId));
  }

  revalidatePath("/admin/agenda");
  revalidatePath("/agendar");
  return { ok: true };
}
