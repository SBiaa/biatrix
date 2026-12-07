import { Pentagrama } from "@/components/marca/Simbolos";

/** Logo horizontal sobre fundo noite: pentagrama + "BIA / Tarot". */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5 md:gap-3">
      <Pentagrama size={40} color="var(--color-magenta-noite)" className="size-[34px] md:size-10" />
      <span className="flex flex-col leading-none">
        <span className="font-accent text-[17px] font-semibold tracking-[0.1em] text-lua md:text-[20px]">
          BIA
        </span>
        <span className="font-display text-[15px] italic text-magenta-noite md:text-[17px]">
          Tarot
        </span>
      </span>
    </span>
  );
}
