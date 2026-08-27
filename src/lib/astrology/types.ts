import type {
  AspectKey,
  HouseSystemKey,
  PlanetKey,
  ZodiacSignKey,
  ZodiacTypeKey,
} from "./constants";

/** Raw input collected from the user / geocoding step. */
export interface NatalChartInput {
  /** Year, e.g. 1990 */
  year: number;
  /** Month, 1 (January) ... 12 (December) — note: NOT zero-indexed. */
  month: number;
  /** Day of month, 1...31 */
  day: number;
  /** Local hour of birth, 0...23 */
  hour: number;
  /** Local minute of birth, 0...59 */
  minute: number;
  /** Decimal latitude, -90...90 */
  latitude: number;
  /** Decimal longitude, -180...180 */
  longitude: number;
  /** Defaults to "placidus" */
  houseSystem?: HouseSystemKey;
  /** Defaults to "tropical" */
  zodiac?: ZodiacTypeKey;
  /** Free-text place name, kept only for display purposes. */
  placeLabel?: string;
}

/** A point's position along the ecliptic, decoupled from the calc library. */
export interface EclipticPosition {
  sign: ZodiacSignKey;
  /** 0...30, degrees within the sign */
  degreeInSign: number;
  /** 0...360, absolute ecliptic longitude */
  absoluteDegree: number;
}

export interface PlanetPlacement extends EclipticPosition {
  planet: PlanetKey;
  house: number;
  retrograde: boolean;
}

export interface AnglePlacement extends EclipticPosition {
  angle: "ascendant" | "midheaven";
}

export interface HouseCusp extends EclipticPosition {
  house: number;
}

export interface AspectResult {
  bodyA: PlanetKey;
  bodyB: PlanetKey;
  aspect: AspectKey;
  /** Actual orb (deviation from the exact angle), in degrees. */
  orb: number;
  /** Maximum orb allowed for this aspect type. */
  orbUsed: number;
}

export interface NatalChartMeta {
  houseSystem: HouseSystemKey;
  zodiac: ZodiacTypeKey;
  /** IANA timezone name derived from latitude/longitude, e.g. "America/Sao_Paulo" */
  timezone: string;
  /** ISO-8601 local birth date/time with UTC offset. */
  localDateTime: string;
  /** ISO-8601 birth date/time converted to UTC. */
  utcDateTime: string;
}

export interface NatalChartResult {
  input: NatalChartInput;
  planets: PlanetPlacement[];
  ascendant: AnglePlacement;
  midheaven: AnglePlacement;
  houses: HouseCusp[];
  aspects: AspectResult[];
  meta: NatalChartMeta;
}
