"use client";

import { useState } from "react";
import { CityAutocomplete } from "@/components/CityAutocomplete";
import { NatalChartHero } from "@/components/NatalChartHero";
import { NatalChartResultView } from "@/components/NatalChartResultView";
import {
  HOUSE_SYSTEM_KEYS,
  HOUSE_SYSTEM_LABELS_PT,
  type HouseSystemKey,
} from "@/lib/astrology/constants";
import type { NatalChartResult } from "@/lib/astrology/types";
import type { CityResult } from "@/lib/geocoding";

const inputClass =
  "w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3.5 py-3 font-body text-body-m text-text-primary outline-none transition-colors duration-fast ease-standard focus:border-border-focus";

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
    <div>
      <NatalChartHero />

      <div className="mx-auto -mt-10 w-full max-w-content-narrow space-y-10 px-6 pb-20 sm:-mt-14">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-md border border-border-subtle bg-surface-card p-6 shadow-md sm:p-8"
        >
          <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
            Dados de nascimento
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-body-s font-semibold text-text-primary">
                Data de nascimento
              </span>
              <input
                type="date"
                value={birthDate}
                onChange={(event) => setBirthDate(event.target.value)}
                className={inputClass}
                required
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-body-s font-semibold text-text-primary">
                Hora de nascimento
              </span>
              <input
                type="time"
                value={birthTime}
                onChange={(event) => setBirthTime(event.target.value)}
                className={inputClass}
                required
              />
            </label>
          </div>

          <CityAutocomplete selectedCity={city} onSelectCity={setCity} />

          <label className="block">
            <span className="mb-1.5 block text-body-s font-semibold text-text-primary">
              Sistema de casas
            </span>
            <select
              value={houseSystem}
              onChange={(event) => setHouseSystem(event.target.value as HouseSystemKey)}
              className={`${inputClass} appearance-none`}
            >
              {HOUSE_SYSTEM_KEYS.map((key) => (
                <option key={key} value={key}>
                  {HOUSE_SYSTEM_LABELS_PT[key]}
                </option>
              ))}
            </select>
          </label>

          {error && <p className="text-body-s text-state-danger">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-accent-primary px-6 py-3.5 font-body text-body-m font-semibold text-white transition-all duration-fast ease-standard hover:-translate-y-px hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 disabled:hover:brightness-100"
          >
            {isSubmitting ? "Calculando..." : "Calcular mapa astral"}
          </button>
        </form>

        {chart && <NatalChartResultView chart={chart} />}
      </div>
    </div>
  );
}
