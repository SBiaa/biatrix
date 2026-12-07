import Image from "next/image";
import { Brilho, Pentagrama } from "@/components/marca/Simbolos";
import { fotos } from "@/config/fotos";

function Retrato() {
  return (
    <div className="relative w-60 lg:w-full lg:max-w-[380px]">
      <div className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-[120px_120px_18px_18px] border-2 border-magenta bg-lilas-300 outline outline-1 outline-offset-8 outline-magenta lg:aspect-[4/5] lg:h-auto lg:rounded-[200px_200px_24px_24px] lg:outline-offset-[10px]">
        {fotos.sobre ? (
          <Image
            src={fotos.sobre}
            alt="Bia com as cartas de tarô"
            fill
            sizes="(min-width: 1024px) 380px, 240px"
            className="object-cover"
          />
        ) : (
          <Pentagrama
            size={120}
            color="var(--color-magenta)"
            strokeWidth={2.4}
            className="size-24 opacity-60 lg:size-32"
          />
        )}
      </div>
      <Brilho
        size={34}
        color="var(--color-magenta)"
        className="absolute -right-4 top-4 size-[26px] lg:-right-[18px] lg:top-6 lg:size-[34px]"
      />
      <Brilho
        size={20}
        color="var(--color-dourado)"
        className="absolute -left-4 bottom-[30px] size-4 lg:-left-5 lg:bottom-10 lg:size-5"
      />
    </div>
  );
}

export function Sobre() {
  return (
    <section id="sobre" className="bg-lilas px-6 pb-16 pt-14 lg:py-24">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-[22px] text-center lg:max-w-[1040px] lg:flex-row lg:gap-14 lg:text-left">
        <div className="flex justify-center lg:flex-[1_1_300px]">
          <Retrato />
        </div>
        <div className="mt-3 flex flex-col gap-[22px] lg:mt-0 lg:flex-[999_1_380px] lg:gap-[18px]">
          <h2 className="font-display text-[34px] font-semibold leading-[1.1] text-ameixa lg:text-[46px] lg:leading-[1.08]">
            As cartas me encontraram duas vezes.
          </h2>
          <p className="text-[17px] leading-[1.6] text-ameixa-700 lg:text-[18px]">
            Na segunda, entendi o recado. Leio o tarô como espelho e como ponte: verdade com
            cuidado, e às vezes com risada.
          </p>
          <p className="font-display text-[26px] italic text-magenta lg:text-[28px]">— Bia</p>
        </div>
      </div>
    </section>
  );
}
