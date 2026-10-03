export interface Service {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  description: string;
  durationLabel: string;
}

/**
 * Placeholder copy — a dona do site deve revisar título, descrição e duração
 * de cada serviço antes de divulgar.
 */
export const services: Service[] = [
  {
    slug: "leitura-de-tarot",
    eyebrow: "Tarô",
    title: "Leitura de Tarô",
    summary: "As cartas mostram o caminho. Você decide o passo.",
    description:
      "Uma leitura aberta ou focada num tema — amor, trabalho, decisões em aberto. As cartas trazem clareza sobre onde você está e o que está por vir.",
    durationLabel: "45 min",
  },
  {
    slug: "mapa-astral-comentado",
    eyebrow: "Astrologia",
    title: "Mapa Astral Comentado",
    summary: "Sua carta natal, traduzida em linguagem de vida real.",
    description:
      "A partir do seu mapa astral real (planetas, casas e aspectos), interpretamos juntas o que isso significa pra sua personalidade, seus ciclos e as fases atuais. Já calculou seu mapa gratuitamente? Traga o resultado pra consulta.",
    durationLabel: "60 min",
  },
  {
    slug: "ritual-personalizado",
    eyebrow: "Rituais",
    title: "Ritual Personalizado",
    summary: "Acenda uma vela. Escreva sua intenção. Comece de novo.",
    description:
      "Um ritual guiado, desenhado pro seu momento — virada de ciclo, lua nova, uma intenção específica que você quer plantar. Você sai com um passo a passo pra repetir sozinha.",
    durationLabel: "40 min",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
