import { ComoFunciona } from "@/components/home/ComoFunciona";
import { DivisorLua } from "@/components/home/DivisorLua";
import { Hero } from "@/components/home/Hero";
import { Leituras } from "@/components/home/Leituras";

export default function Home() {
  return (
    <>
      <Hero />
      <DivisorLua />
      <ComoFunciona />
      <Leituras />
    </>
  );
}
