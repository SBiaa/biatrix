/**
 * City -> latitude/longitude lookup using Open-Meteo's Geocoding API.
 * Free, keyless, no rate-limit registration required — good fit for a
 * from-scratch natal chart calculator with no paid third-party dependency.
 * https://open-meteo.com/en/docs/geocoding-api
 */

const GEOCODING_ENDPOINT = "https://geocoding-api.open-meteo.com/v1/search";

export interface CityResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  /** IANA timezone name, e.g. "America/Sao_Paulo" (informational only — the
   * natal chart engine derives timezone/DST history from lat/lng itself). */
  timezone: string;
  country: string;
  /** State/province, when available. */
  admin1?: string;
}

interface OpenMeteoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  timezone: string;
  country: string;
  admin1?: string;
}

interface OpenMeteoResponse {
  results?: OpenMeteoResult[];
}

export async function searchCities(query: string): Promise<CityResult[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const url = new URL(GEOCODING_ENDPOINT);
  url.searchParams.set("name", trimmed);
  url.searchParams.set("count", "8");
  url.searchParams.set("language", "pt");
  url.searchParams.set("format", "json");

  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) {
    throw new Error(`Geocoding falhou com status ${response.status}`);
  }

  const data = (await response.json()) as OpenMeteoResponse;

  return (data.results ?? []).map((result) => ({
    id: result.id,
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone,
    country: result.country,
    admin1: result.admin1,
  }));
}
