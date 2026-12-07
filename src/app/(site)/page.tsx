import { ComoFunciona } from "@/components/home/ComoFunciona";
import { DivisorLua } from "@/components/home/DivisorLua";
import { EntreMundos } from "@/components/home/EntreMundos";
import { Hero } from "@/components/home/Hero";
import { Leituras } from "@/components/home/Leituras";
import { SeusAstros } from "@/components/home/SeusAstros";
import { Sobre } from "@/components/home/Sobre";

export default function Home() {
  return (
    <>
      <Hero />
      <DivisorLua />
      <ComoFunciona />
      <Leituras />
      <Sobre />
      <SeusAstros />
      <EntreMundos />
    </>
  );
}
