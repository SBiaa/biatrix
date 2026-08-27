"use client";

import { useEffect, useRef, useState } from "react";
import type { CityResult } from "@/lib/geocoding";

interface CityAutocompleteProps {
  selectedCity: CityResult | null;
  onSelectCity: (city: CityResult | null) => void;
}

function formatCityLabel(city: CityResult): string {
  const parts = [city.name, city.admin1, city.country].filter(Boolean);
  return parts.join(", ");
}

export function CityAutocomplete({ selectedCity, onSelectCity }: CityAutocompleteProps) {
  const [query, setQuery] = useState(selectedCity ? formatCityLabel(selectedCity) : "");
  const [results, setResults] = useState<CityResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedCity && query === formatCityLabel(selectedCity)) return;

    const trimmed = query.trim();
    if (trimmed.length < 2) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResults([]);
      return;
    }

    setIsLoading(true);
    const timeoutId = setTimeout(() => {
      fetch(`/api/geocode?q=${encodeURIComponent(trimmed)}`)
        .then((res) => res.json())
        .then((data: { cities?: CityResult[] }) => {
          setResults(data.cities ?? []);
          setIsOpen(true);
        })
        .catch(() => setResults([]))
        .finally(() => setIsLoading(false));
    }, 350);

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor="city-input" className="mb-1 block text-sm font-medium text-slate-700">
        Cidade de nascimento
      </label>
      <input
        id="city-input"
        type="text"
        autoComplete="off"
        placeholder="Digite o nome da cidade..."
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          onSelectCity(null);
        }}
        onFocus={() => results.length > 0 && setIsOpen(true)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        required
      />
      {isLoading && (
        <span className="absolute right-3 top-9 text-xs text-slate-400">buscando...</span>
      )}
      {isOpen && results.length > 0 && (
        <ul className="absolute z-10 mt-1 max-h-64 w-full overflow-auto rounded-md border border-slate-200 bg-white shadow-lg">
          {results.map((city) => (
            <li key={city.id}>
              <button
                type="button"
                className="block w-full px-3 py-2 text-left text-sm hover:bg-indigo-50"
                onClick={() => {
                  onSelectCity(city);
                  setQuery(formatCityLabel(city));
                  setIsOpen(false);
                }}
              >
                {formatCityLabel(city)}
                <span className="ml-2 text-xs text-slate-400">
                  {city.latitude.toFixed(2)}, {city.longitude.toFixed(2)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {selectedCity && (
        <p className="mt-1 text-xs text-slate-500">
          Fuso horário: {selectedCity.timezone}
        </p>
      )}
    </div>
  );
}
