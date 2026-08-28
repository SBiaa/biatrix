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

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
      {children}
    </p>
  );
}

export function NatalChartResultView({ chart }: { chart: NatalChartResult }) {
  return (
    <div className="space-y-10">
      <section className="rounded-sm border border-border-subtle bg-surface-sunken p-4 text-body-s text-text-secondary">
        <p>
          Sistema de casas:{" "}
          <span className="font-semibold text-text-primary">
            {HOUSE_SYSTEM_LABELS_PT[chart.meta.houseSystem]}
          </span>{" "}
          · Fuso horário do local:{" "}
          <span className="font-semibold text-text-primary">{chart.meta.timezone}</span>
        </p>
        <p className="mt-1">
          Horário local: {chart.meta.localDateTime} · Horário UTC: {chart.meta.utcDateTime}
        </p>
      </section>

      <section>
        <SectionEyebrow>✦ Ângulos</SectionEyebrow>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[chart.ascendant, chart.midheaven].map((angle) => (
            <div
              key={angle.angle}
              className="rounded-md border border-border-subtle bg-surface-card p-5 shadow-sm"
            >
              <p className="text-body-s text-text-muted">{ANGLE_LABELS_PT[angle.angle]}</p>
              <p className="mt-1 font-display text-heading-l text-text-primary">
                <span className="text-accent-primary">{ZODIAC_SIGN_SYMBOLS[angle.sign]}</span>{" "}
                {ZODIAC_SIGN_LABELS_PT[angle.sign]}{" "}
                <span className="text-text-muted">{formatDegree(angle.degreeInSign)}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionEyebrow>Planetas</SectionEyebrow>
        <div className="overflow-x-auto rounded-md border border-border-subtle bg-surface-card shadow-sm">
          <table className="min-w-full divide-y divide-border-subtle text-body-s">
            <thead className="bg-surface-sunken">
              <tr>
                <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Planeta</th>
                <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Signo</th>
                <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Grau</th>
                <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Casa</th>
                <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">
                  Retrógrado
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {chart.planets.map((placement) => (
                <tr key={placement.planet}>
                  <td className="px-4 py-2.5 font-semibold text-text-primary">
                    {PLANET_LABELS_PT[placement.planet]}
                  </td>
                  <td className="px-4 py-2.5 text-text-secondary">
                    <span className="text-accent-primary">
                      {ZODIAC_SIGN_SYMBOLS[placement.sign]}
                    </span>{" "}
                    {ZODIAC_SIGN_LABELS_PT[placement.sign]}
                  </td>
                  <td className="px-4 py-2.5 text-text-secondary">
                    {formatDegree(placement.degreeInSign)}
                  </td>
                  <td className="px-4 py-2.5 text-text-secondary">
                    {HOUSE_ORDINAL_LABELS_PT[placement.house]}
                  </td>
                  <td className="px-4 py-2.5 text-text-secondary">
                    {placement.retrograde ? "Sim" : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <SectionEyebrow>Casas</SectionEyebrow>
        <div className="overflow-x-auto rounded-md border border-border-subtle bg-surface-card shadow-sm">
          <table className="min-w-full divide-y divide-border-subtle text-body-s">
            <thead className="bg-surface-sunken">
              <tr>
                <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Casa</th>
                <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">
                  Signo na cúspide
                </th>
                <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Grau</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {chart.houses.map((house) => (
                <tr key={house.house}>
                  <td className="px-4 py-2.5 font-semibold text-text-primary">
                    {HOUSE_ORDINAL_LABELS_PT[house.house]}
                  </td>
                  <td className="px-4 py-2.5 text-text-secondary">
                    <span className="text-accent-primary">{ZODIAC_SIGN_SYMBOLS[house.sign]}</span>{" "}
                    {ZODIAC_SIGN_LABELS_PT[house.sign]}
                  </td>
                  <td className="px-4 py-2.5 text-text-secondary">
                    {formatDegree(house.degreeInSign)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <SectionEyebrow>Aspectos</SectionEyebrow>
        {chart.aspects.length === 0 ? (
          <p className="text-body-s text-text-muted">Nenhum aspecto maior encontrado.</p>
        ) : (
          <ul className="divide-y divide-border-subtle rounded-md border border-border-subtle bg-surface-card shadow-sm">
            {chart.aspects.map((aspect, index) => (
              <li
                key={`${aspect.bodyA}-${aspect.bodyB}-${aspect.aspect}-${index}`}
                className="flex items-center justify-between px-4 py-2.5 text-body-s"
              >
                <span className="text-text-primary">
                  {PLANET_LABELS_PT[aspect.bodyA]}{" "}
                  <span className="text-accent-primary">{ASPECT_SYMBOLS[aspect.aspect]}</span>{" "}
                  {PLANET_LABELS_PT[aspect.bodyB]}
                </span>
                <span className="text-text-muted">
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
