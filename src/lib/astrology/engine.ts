import { Horoscope, Origin } from "circular-natal-horoscope-js";
import type { AspectKey, PlanetKey, ZodiacSignKey } from "./constants";
import { PLANET_KEYS } from "./constants";
import type {
  AnglePlacement,
  AspectResult,
  EclipticPosition,
  HouseCusp,
  NatalChartInput,
  NatalChartResult,
  PlanetPlacement,
} from "./types";

/**
 * Thin normalization layer around circular-natal-horoscope-js.
 *
 * This is the ONLY file that talks to the calculation library. It converts
 * the library's loosely-typed output into the domain types in ./types, so
 * everything downstream (API routes, UI, and a future interpretation layer)
 * depends only on that stable shape — not on the library's internals.
 */

interface RawChartPosition {
  Ecliptic: { DecimalDegrees: number };
}

interface RawSign {
  key: string;
}

interface RawBody {
  key: string;
  Sign: RawSign;
  ChartPosition: RawChartPosition;
  House: { id: number };
  isRetrograde: boolean;
}

interface RawAngle {
  Sign: RawSign;
  ChartPosition: RawChartPosition;
}

interface RawHouse {
  id: number;
  Sign: RawSign;
  ChartPosition: { StartPosition: RawChartPosition };
}

interface RawAspect {
  point1Key: string;
  point2Key: string;
  aspectKey: string;
  orb: number;
  orbUsed: number;
}

function toEclipticPosition(chartPosition: RawChartPosition, sign: RawSign): EclipticPosition {
  const absoluteDegree = chartPosition.Ecliptic.DecimalDegrees;
  return {
    sign: sign.key as ZodiacSignKey,
    absoluteDegree,
    degreeInSign: absoluteDegree % 30,
  };
}

function isPlanetKey(key: string): key is PlanetKey {
  return (PLANET_KEYS as readonly string[]).includes(key);
}

export function calculateNatalChart(input: NatalChartInput): NatalChartResult {
  const houseSystem = input.houseSystem ?? "placidus";
  const zodiac = input.zodiac ?? "tropical";

  const origin = new Origin({
    year: input.year,
    month: input.month - 1, // library expects 0 = January
    date: input.day,
    hour: input.hour,
    minute: input.minute,
    latitude: input.latitude,
    longitude: input.longitude,
  });

  const horoscope = new Horoscope({
    origin,
    houseSystem,
    zodiac,
    aspectPoints: ["bodies", "angles"],
    aspectWithPoints: ["bodies", "angles"],
    aspectTypes: ["major"],
    language: "en",
  });

  const rawBodies = (horoscope.CelestialBodies.all as RawBody[]).filter((body) =>
    isPlanetKey(body.key),
  );

  const planets: PlanetPlacement[] = rawBodies.map((body) => ({
    planet: body.key as PlanetKey,
    house: body.House.id,
    retrograde: body.isRetrograde,
    ...toEclipticPosition(body.ChartPosition, body.Sign),
  }));

  const rawAscendant = horoscope.Ascendant as RawAngle;
  const rawMidheaven = horoscope.Midheaven as RawAngle;

  const ascendant: AnglePlacement = {
    angle: "ascendant",
    ...toEclipticPosition(rawAscendant.ChartPosition, rawAscendant.Sign),
  };

  const midheaven: AnglePlacement = {
    angle: "midheaven",
    ...toEclipticPosition(rawMidheaven.ChartPosition, rawMidheaven.Sign),
  };

  const houses: HouseCusp[] = (horoscope.Houses as RawHouse[]).map((house) => ({
    house: house.id,
    ...toEclipticPosition(house.ChartPosition.StartPosition, house.Sign),
  }));

  const aspects: AspectResult[] = (horoscope.Aspects.all as RawAspect[])
    .filter((aspect) => isPlanetKey(aspect.point1Key) && isPlanetKey(aspect.point2Key))
    .map((aspect) => ({
      bodyA: aspect.point1Key as PlanetKey,
      bodyB: aspect.point2Key as PlanetKey,
      aspect: aspect.aspectKey as AspectKey,
      orb: aspect.orb,
      orbUsed: aspect.orbUsed,
    }));

  return {
    input,
    planets,
    ascendant,
    midheaven,
    houses,
    aspects,
    meta: {
      houseSystem,
      zodiac,
      timezone: origin.timezone.name,
      localDateTime: origin.localTimeFormatted,
      utcDateTime: origin.utcTimeFormatted,
    },
  };
}
