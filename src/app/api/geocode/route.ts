import { NextRequest, NextResponse } from "next/server";
import { searchCities } from "@/lib/geocoding";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";

  try {
    const cities = await searchCities(query);
    return NextResponse.json({ cities });
  } catch {
    return NextResponse.json(
      { error: "Não foi possível buscar cidades no momento." },
      { status: 502 },
    );
  }
}
