import { precos } from "@/config/precos";

export type DesenhoLeitura = "pergunta" | "coracao" | "panorama";

export interface Leitura {
  slug: string;
  titulo: string;
  resumo: string;
  preco: number;
  desenho: DesenhoLeitura;
  /** Card escuro, com selo de destaque. */
  destaque?: string;
}

export const leituras: Leitura[] = [
  {
    slug: "uma-pergunta-ao-universo",
    titulo: "Uma Pergunta ao Universo",
    resumo: "Uma dúvida, uma resposta clara.",
    preco: precos.umaPerguntaAoUniverso,
    desenho: "pergunta",
  },
  {
    slug: "leitura-do-coracao",
    titulo: "Leitura do Coração",
    resumo: "Amor e relacionamentos.",
    preco: precos.leituraDoCoracao,
    desenho: "coracao",
  },
  {
    slug: "panorama",
    titulo: "Panorama",
    resumo: "Sua vida inteira na mesa.",
    preco: precos.panorama,
    desenho: "panorama",
    destaque: "A mais completa",
  },
];

export function formatarPreco(valor: number): string {
  const temCentavos = !Number.isInteger(valor);
  return `R$ ${valor.toLocaleString("pt-BR", {
    minimumFractionDigits: temCentavos ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}
