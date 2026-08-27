import {
  ANGLE_LABELS_PT,
  ASPECT_LABELS_PT,
  ASPECT_SYMBOLS,
  HOUSE_ORDINAL_LABELS_PT,
  HOUSE_SYSTEM_LABELS_PT,
  PLANET_LABELS_PT,
  ZODIAC_SIGN_LABELS_PT,
  ZODIAC_SIGN_SYMBOLS,
} from "@/lib/astrology/constants";
import type { NatalChartResult } from "@/lib/astrology/types";

function formatDegree(degreeInSign: number): string {
  const degrees = Math.floor(degreeInSign);
  const minutes = Math.round((degreeInSign - degrees) * 60);
  return `${degrees}°${minutes.toString().padStart(2, "0")}'`;
}

export function NatalChartResultView({ chart }: { chart: NatalChartResult }) {
  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-600">
        <p>
          Sistema de casas:{" "}
          <span className="font-medium text-slate-900">
            {HOUSE_SYSTEM_LABELS_PT[chart.meta.houseSystem]}
          </span>{" "}
          · Fuso horário do local:{" "}
          <span className="font-medium text-slate-900">{chart.meta.timezone}</span>
        </p>
        <p>
          Horário local: {chart.meta.localDateTime} · Horário UTC: {chart.meta.utcDateTime}
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Ângulos</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[chart.ascendant, chart.midheaven].map((angle) => (
            <div
              key={angle.angle}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <p className="text-sm text-slate-500">{ANGLE_LABELS_PT[angle.angle]}</p>
              <p className="text-lg font-medium text-slate-900">
                {ZODIAC_SIGN_SYMBOLS[angle.sign]} {ZODIAC_SIGN_LABELS_PT[angle.sign]}{" "}
                {formatDegree(angle.degreeInSign)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Planetas</h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-2 text-left font-medium text-slate-600">Planeta</th>
                <th className="px-4 py-2 text-left font-medium text-slate-600">Signo</th>
                <th className="px-4 py-2 text-left font-medium text-slate-600">Grau</th>
                <th className="px-4 py-2 text-left font-medium text-slate-600">Casa</th>
                <th className="px-4 py-2 text-left font-medium text-slate-600">Retrógrado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {chart.planets.map((placement) => (
                <tr key={placement.planet}>
                  <td className="px-4 py-2 font-medium text-slate-900">
                    {PLANET_LABELS_PT[placement.planet]}
                  </td>
                  <td className="px-4 py-2 text-slate-700">
                    {ZODIAC_SIGN_SYMBOLS[placement.sign]} {ZODIAC_SIGN_LABELS_PT[placement.sign]}
                  </td>
                  <td className="px-4 py-2 text-slate-700">
                    {formatDegree(placement.degreeInSign)}
                  </td>
                  <td className="px-4 py-2 text-slate-700">
                    {HOUSE_ORDINAL_LABELS_PT[placement.house]}
                  </td>
                  <td className="px-4 py-2 text-slate-700">{placement.retrograde ? "Sim" : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Casas</h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-2 text-left font-medium text-slate-600">Casa</th>
                <th className="px-4 py-2 text-left font-medium text-slate-600">Signo na cúspide</th>
                <th className="px-4 py-2 text-left font-medium text-slate-600">Grau</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {chart.houses.map((house) => (
                <tr key={house.house}>
                  <td className="px-4 py-2 font-medium text-slate-900">
                    {HOUSE_ORDINAL_LABELS_PT[house.house]}
                  </td>
                  <td className="px-4 py-2 text-slate-700">
                    {ZODIAC_SIGN_SYMBOLS[house.sign]} {ZODIAC_SIGN_LABELS_PT[house.sign]}
                  </td>
                  <td className="px-4 py-2 text-slate-700">{formatDegree(house.degreeInSign)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Aspectos</h2>
        {chart.aspects.length === 0 ? (
          <p className="text-sm text-slate-500">Nenhum aspecto maior encontrado.</p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white">
            {chart.aspects.map((aspect, index) => (
              <li
                key={`${aspect.bodyA}-${aspect.bodyB}-${aspect.aspect}-${index}`}
                className="flex items-center justify-between px-4 py-2 text-sm"
              >
                <span className="text-slate-900">
                  {PLANET_LABELS_PT[aspect.bodyA]}{" "}
                  <span className="text-slate-400">{ASPECT_SYMBOLS[aspect.aspect]}</span>{" "}
                  {PLANET_LABELS_PT[aspect.bodyB]}
                </span>
                <span className="text-slate-500">
                  {ASPECT_LABELS_PT[aspect.aspect]} · orbe {aspect.orb.toFixed(2)}°
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
