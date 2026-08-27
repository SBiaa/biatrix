"use client";

import { useState } from "react";
import { CityAutocomplete } from "@/components/CityAutocomplete";
import { NatalChartResultView } from "@/components/NatalChartResultView";
import {
  HOUSE_SYSTEM_KEYS,
  HOUSE_SYSTEM_LABELS_PT,
  type HouseSystemKey,
} from "@/lib/astrology/constants";
import type { NatalChartResult } from "@/lib/astrology/types";
import type { CityResult } from "@/lib/geocoding";

export function NatalChartApp() {
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [city, setCity] = useState<CityResult | null>(null);
  const [houseSystem, setHouseSystem] = useState<HouseSystemKey>("placidus");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chart, setChart] = useState<NatalChartResult | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (!city) {
      setError("Selecione uma cidade na lista de sugestões.");
      return;
    }

    setIsSubmitting(true);
    setChart(null);

    try {
      const response = await fetch("/api/natal-chart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: birthDate,
          time: birthTime,
          latitude: city.latitude,
          longitude: city.longitude,
          houseSystem,
          placeLabel: city.name,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Não foi possível calcular o mapa astral.");
        return;
      }

      setChart(data as NatalChartResult);
    } catch {
      setError("Erro de conexão ao calcular o mapa astral.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-10 px-4 py-10">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Mapa Astral</h1>
        <p className="mt-1 text-sm text-slate-600">
          Calcule as posições planetárias reais do seu mapa natal a partir da data, hora e
          local de nascimento.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="birth-date" className="mb-1 block text-sm font-medium text-slate-700">
              Data de nascimento
            </label>
            <input
              id="birth-date"
              type="date"
              value={birthDate}
              onChange={(event) => setBirthDate(event.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="birth-time" className="mb-1 block text-sm font-medium text-slate-700">
              Hora de nascimento
            </label>
            <input
              id="birth-time"
              type="time"
              value={birthTime}
              onChange={(event) => setBirthTime(event.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              required
            />
          </div>
        </div>

        <CityAutocomplete selectedCity={city} onSelectCity={setCity} />

        <div>
          <label htmlFor="house-system" className="mb-1 block text-sm font-medium text-slate-700">
            Sistema de casas
          </label>
          <select
            id="house-system"
            value={houseSystem}
            onChange={(event) => setHouseSystem(event.target.value as HouseSystemKey)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            {HOUSE_SYSTEM_KEYS.map((key) => (
              <option key={key} value={key}>
                {HOUSE_SYSTEM_LABELS_PT[key]}
              </option>
            ))}
          </select>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Calculando..." : "Calcular mapa astral"}
        </button>
      </form>

      {chart && <NatalChartResultView chart={chart} />}
    </div>
  );
}
