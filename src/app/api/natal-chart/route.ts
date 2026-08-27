import { NextRequest, NextResponse } from "next/server";
import { HOUSE_SYSTEM_KEYS, type HouseSystemKey } from "@/lib/astrology/constants";
import { calculateNatalChart } from "@/lib/astrology/engine";

interface NatalChartRequestBody {
  /** "YYYY-MM-DD" */
  date?: string;
  /** "HH:MM" */
  time?: string;
  latitude?: number;
  longitude?: number;
  houseSystem?: string;
  placeLabel?: string;
}

function isHouseSystemKey(value: string): value is HouseSystemKey {
  return (HOUSE_SYSTEM_KEYS as readonly string[]).includes(value);
}

export async function POST(request: NextRequest) {
  let body: NatalChartRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const { date, time, latitude, longitude, houseSystem, placeLabel } = body;

  const dateMatch = date?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const timeMatch = time?.match(/^(\d{2}):(\d{2})$/);

  if (!dateMatch) {
    return NextResponse.json(
      { error: "Data de nascimento inválida. Use o formato AAAA-MM-DD." },
      { status: 400 },
    );
  }
  if (!timeMatch) {
    return NextResponse.json(
      { error: "Hora de nascimento inválida. Use o formato HH:MM." },
      { status: 400 },
    );
  }
  if (typeof latitude !== "number" || typeof longitude !== "number") {
    return NextResponse.json(
      { error: "Selecione uma cidade válida para obter latitude/longitude." },
      { status: 400 },
    );
  }
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    return NextResponse.json({ error: "Coordenadas fora do intervalo válido." }, { status: 400 });
  }
  if (houseSystem !== undefined && !isHouseSystemKey(houseSystem)) {
    return NextResponse.json({ error: "Sistema de casas inválido." }, { status: 400 });
  }

  const [, yearStr, monthStr, dayStr] = dateMatch;
  const [, hourStr, minuteStr] = timeMatch;

  try {
    const chart = calculateNatalChart({
      year: Number(yearStr),
      month: Number(monthStr),
      day: Number(dayStr),
      hour: Number(hourStr),
      minute: Number(minuteStr),
      latitude,
      longitude,
      houseSystem,
      placeLabel,
    });

    return NextResponse.json(chart);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro desconhecido.";
    return NextResponse.json(
      { error: `Não foi possível calcular o mapa astral: ${message}` },
      { status: 500 },
    );
  }
}
