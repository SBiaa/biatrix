import { and, asc, eq, gte } from "drizzle-orm";
import { getDb } from "@/db";
import { availabilitySlots, bookings } from "@/db/schema";

export interface OpenSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
}

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Open slots from today onward, grouped by date (ascending). */
export async function getOpenSlotsGroupedByDate(): Promise<Map<string, OpenSlot[]>> {
  const db = getDb();
  const rows = await db
    .select({
      id: availabilitySlots.id,
      date: availabilitySlots.date,
      startTime: availabilitySlots.startTime,
      endTime: availabilitySlots.endTime,
    })
    .from(availabilitySlots)
    .where(and(eq(availabilitySlots.status, "open"), gte(availabilitySlots.date, todayIsoDate())))
    .orderBy(asc(availabilitySlots.date), asc(availabilitySlots.startTime));

  const grouped = new Map<string, OpenSlot[]>();
  for (const row of rows) {
    const list = grouped.get(row.date) ?? [];
    list.push(row);
    grouped.set(row.date, list);
  }
  return grouped;
}

export interface SlotWithBooking {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  status: string;
  booking: {
    clientName: string;
    clientEmail: string;
    clientPhone: string | null;
    notes: string | null;
  } | null;
}

/** All upcoming slots (any status) with their booking details, for the admin agenda view. */
export async function getUpcomingSlotsWithBookings(): Promise<SlotWithBooking[]> {
  const db = getDb();
  const rows = await db
    .select({
      id: availabilitySlots.id,
      date: availabilitySlots.date,
      startTime: availabilitySlots.startTime,
      endTime: availabilitySlots.endTime,
      status: availabilitySlots.status,
      clientName: bookings.clientName,
      clientEmail: bookings.clientEmail,
      clientPhone: bookings.clientPhone,
      notes: bookings.notes,
    })
    .from(availabilitySlots)
    .leftJoin(bookings, eq(bookings.slotId, availabilitySlots.id))
    .where(gte(availabilitySlots.date, todayIsoDate()))
    .orderBy(asc(availabilitySlots.date), asc(availabilitySlots.startTime));

  return rows.map((row) => ({
    id: row.id,
    date: row.date,
    startTime: row.startTime,
    endTime: row.endTime,
    status: row.status,
    booking: row.clientName
      ? {
          clientName: row.clientName,
          clientEmail: row.clientEmail!,
          clientPhone: row.clientPhone,
          notes: row.notes,
        }
      : null,
  }));
}
