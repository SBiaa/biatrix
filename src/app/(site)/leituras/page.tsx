import type { Metadata } from "next";
import { Catalogo } from "@/components/leituras/Catalogo";

export const metadata: Metadata = {
  title: "Catálogo completo",
  description:
    "Todas as leituras de tarô (e a Mesa Real, de baralho cigano) em áudio da Bia Tarot, com preço e o que cada uma inclui.",
};

export default function LeiturasPage() {
  return <Catalogo />;
}
