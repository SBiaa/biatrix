/**
 * Canonical keys and pt-BR labels for the astrology domain.
 *
 * Keys mirror what circular-natal-horoscope-js returns (see engine.ts), so this
 * file doubles as the stable vocabulary a future interpretation layer can key
 * off of (e.g. `MEANINGS[planet][sign]`, `MEANINGS[planet].house[house]`).
 */

export const PLANET_KEYS = [
  "sun",
  "moon",
  "mercury",
  "venus",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
  "pluto",
] as const;

export type PlanetKey = (typeof PLANET_KEYS)[number];

export const ZODIAC_SIGN_KEYS = [
  "aries",
  "taurus",
  "gemini",
  "cancer",
  "leo",
  "virgo",
  "libra",
  "scorpio",
  "sagittarius",
  "capricorn",
  "aquarius",
  "pisces",
] as const;

export type ZodiacSignKey = (typeof ZODIAC_SIGN_KEYS)[number];

export const ASPECT_KEYS = [
  "conjunction",
  "opposition",
  "trine",
  "square",
  "sextile",
] as const;

export type AspectKey = (typeof ASPECT_KEYS)[number];

export const HOUSE_SYSTEM_KEYS = [
  "placidus",
  "koch",
  "campanus",
  "whole-sign",
  "equal-house",
  "regiomontanus",
  "topocentric",
] as const;

export type HouseSystemKey = (typeof HOUSE_SYSTEM_KEYS)[number];

export const ZODIAC_TYPE_KEYS = ["tropical", "sidereal"] as const;
export type ZodiacTypeKey = (typeof ZODIAC_TYPE_KEYS)[number];

export const PLANET_LABELS_PT: Record<PlanetKey, string> = {
  sun: "Sol",
  moon: "Lua",
  mercury: "Mercúrio",
  venus: "Vênus",
  mars: "Marte",
  jupiter: "Júpiter",
  saturn: "Saturno",
  uranus: "Urano",
  neptune: "Netuno",
  pluto: "Plutão",
};

export const ZODIAC_SIGN_LABELS_PT: Record<ZodiacSignKey, string> = {
  aries: "Áries",
  taurus: "Touro",
  gemini: "Gêmeos",
  cancer: "Câncer",
  leo: "Leão",
  virgo: "Virgem",
  libra: "Libra",
  scorpio: "Escorpião",
  sagittarius: "Sagitário",
  capricorn: "Capricórnio",
  aquarius: "Aquário",
  pisces: "Peixes",
};

export const ZODIAC_SIGN_SYMBOLS: Record<ZodiacSignKey, string> = {
  aries: "♈",
  taurus: "♉",
  gemini: "♊",
  cancer: "♋",
  leo: "♌",
  virgo: "♍",
  libra: "♎",
  scorpio: "♏",
  sagittarius: "♐",
  capricorn: "♑",
  aquarius: "♒",
  pisces: "♓",
};

export const ASPECT_LABELS_PT: Record<AspectKey, string> = {
  conjunction: "Conjunção",
  opposition: "Oposição",
  trine: "Trígono",
  square: "Quadratura",
  sextile: "Sextil",
};

export const ASPECT_SYMBOLS: Record<AspectKey, string> = {
  conjunction: "☌",
  opposition: "☍",
  trine: "△",
  square: "□",
  sextile: "⚹",
};

export const HOUSE_SYSTEM_LABELS_PT: Record<HouseSystemKey, string> = {
  placidus: "Placidus",
  koch: "Koch",
  campanus: "Campanus",
  "whole-sign": "Signos Inteiros",
  "equal-house": "Casas Iguais",
  regiomontanus: "Regiomontanus",
  topocentric: "Topocêntrico",
};

export const HOUSE_ORDINAL_LABELS_PT: Record<number, string> = {
  1: "1ª casa",
  2: "2ª casa",
  3: "3ª casa",
  4: "4ª casa",
  5: "5ª casa",
  6: "6ª casa",
  7: "7ª casa",
  8: "8ª casa",
  9: "9ª casa",
  10: "10ª casa",
  11: "11ª casa",
  12: "12ª casa",
};

export const ANGLE_LABELS_PT = {
  ascendant: "Ascendente",
  midheaven: "Meio do Céu (MC)",
} as const;
