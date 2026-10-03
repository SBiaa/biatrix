import type { Metadata } from "next";
import { NatalChartApp } from "@/components/NatalChartApp";

export const metadata: Metadata = {
  title: "Mapa Astral",
  description: "Calcule seu mapa astral com posições planetárias reais, direto dos astros.",
};

export default function MapaAstralPage() {
  return <NatalChartApp />;
}
