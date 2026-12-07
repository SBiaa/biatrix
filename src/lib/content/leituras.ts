import { precos } from "@/config/precos";

export type DesenhoLeitura = "pergunta" | "coracao" | "panorama";
export type Baralho = "tarot" | "cigano";

export interface Leitura {
  slug: string;
  titulo: string;
  /** Frase curta: aparece nos cards da home e no catálogo. */
  resumo: string;
  /** Parágrafo mais longo, só no catálogo completo (/leituras). */
  descricao?: string;
  /** Ex.: "3 cartas", "8 cartas (4 pra cada caminho)". */
  cartas: string;
  duracaoAudio?: string;
  /** O que cada carta representa, pra quem quiser ver antes de pedir. */
  posicoes?: string[];
  /** "cigano" só na Mesa Real — todo o resto é Tarô. */
  baralho?: Baralho;
  preco: number;
  /** Desenho de cartas específico: só as 3 leituras da home têm um. */
  desenho?: DesenhoLeitura;
  /** Selo do card escuro (home) ou da etiqueta (catálogo). */
  destaque?: string;
  /** true = aparece nos 3 cards da home, em "As leituras". */
  destaqueHome?: boolean;
}

export const leituras: Leitura[] = [
  {
    slug: "uma-pergunta-ao-universo",
    titulo: "Uma Pergunta ao Universo",
    resumo: "Uma dúvida, uma resposta clara.",
    cartas: "3 cartas",
    duracaoAudio: "5 a 8 min de áudio",
    preco: precos.umaPerguntaAoUniverso,
    desenho: "pergunta",
    destaqueHome: true,
  },
  {
    slug: "leitura-do-coracao",
    titulo: "Leitura do Coração",
    resumo: "Amor e relacionamentos.",
    cartas: "5 a 7 cartas",
    duracaoAudio: "15 a 20 min de áudio",
    preco: precos.leituraDoCoracao,
    desenho: "coracao",
    destaqueHome: true,
  },
  {
    slug: "panorama",
    titulo: "Panorama",
    resumo: "Sua vida inteira na mesa.",
    cartas: "7 a 10 cartas",
    duracaoAudio: "25 a 35 min de áudio",
    preco: precos.panorama,
    desenho: "panorama",
    destaque: "A mais completa",
    destaqueHome: true,
  },
  {
    slug: "autoconhecimento",
    titulo: "Autoconhecimento",
    resumo: "Pra ver o que você não é, e o que sobra quando tira a máscara.",
    descricao:
      "Uma leitura voltada pra dentro: menos sobre o futuro, mais sobre desmontar crenças que você carrega sobre si mesma sem nem notar.",
    cartas: "5 cartas",
    duracaoAudio: "10 a 15 min de áudio",
    posicoes: [
      "O que você acha que é, mas não é",
      "O que vê de positivo em você que não é bem verdade",
      "O que vê de negativo em você que também não é verdade",
      "O que você nega gostar, só por birra",
      "Um talento seu que você não acredita ter",
    ],
    preco: precos.autoconhecimento,
  },
  {
    slug: "escolha-de-caminhos",
    titulo: "Escolha de Caminhos",
    resumo: "Duas portas, uma decisão. As cartas mostram o que tem atrás de cada uma.",
    descricao:
      "Quando você está entre duas opções e não sabe qual escolher, essa leitura compara os dois caminhos lado a lado, carta por carta.",
    cartas: "8 cartas (4 pra cada caminho)",
    duracaoAudio: "15 a 20 min de áudio",
    posicoes: [
      "O que favorece esse caminho",
      "O que precisa de atenção",
      "Pra onde esse caminho tende a ir",
      "O conselho das cartas",
    ],
    preco: precos.escolhaDeCaminhos,
  },
  {
    slug: "mapa-do-ano",
    titulo: "Mapa do Ano",
    resumo: "A energia do ano, o desafio principal e o que cada mês guarda.",
    descricao:
      "Um panorama mês a mês: boa pra fazer na virada do ano ou em qualquer início de ciclo, pra se planejar com mais clareza.",
    cartas: "14 cartas (ano + desafio + 12 meses)",
    duracaoAudio: "35 a 45 min de áudio",
    posicoes: [
      "Carta do ano",
      "Desafio do ano",
      "Janeiro",
      "Fevereiro",
      "Março",
      "Abril",
      "Maio",
      "Junho",
      "Julho",
      "Agosto",
      "Setembro",
      "Outubro",
      "Novembro",
      "Dezembro",
    ],
    preco: precos.mapaDoAno,
  },
  {
    slug: "leitura-master",
    titulo: "Leitura Master",
    resumo: "Um raio-x fixo dos 10 cantos da sua vida, com conselho e tendência futura.",
    descricao:
      "Parecida com a Panorama, mas com posições fixas: cada carta já nasce com um lugar certo pra olhar, do campo pessoal ao espiritual.",
    cartas: "10 cartas (posições fixas)",
    duracaoAudio: "30 a 40 min de áudio",
    posicoes: [
      "Campo pessoal",
      "Profissional",
      "Financeiro",
      "Vida amorosa",
      "Relação familiar",
      "Espiritual",
      "Campo social",
      "Bloqueio geral",
      "Conselho geral",
      "Tendência futura",
    ],
    preco: precos.leituraMaster,
    destaque: "A mais detalhada",
  },
  {
    slug: "mesa-real",
    titulo: "Mesa Real",
    resumo: "A tiragem clássica de 36 cartas: um panorama bem mais detalhado da sua vida.",
    descricao:
      "Essa é a única leitura do catálogo com o Baralho Cigano (Lenormand), não o Tarô. 36 cartas cobrindo praticamente tudo: projetos, dinheiro, amor, família, mudanças e mais.",
    cartas: "36 cartas",
    duracaoAudio: "45 a 60 min de áudio",
    baralho: "cigano",
    preco: precos.mesaReal,
  },
];

/** Leituras mostradas nos 3 cards da home, em "As leituras". */
export const leiturasDestaque = leituras.filter((leitura) => leitura.destaqueHome);

export function formatarPreco(valor: number): string {
  const temCentavos = !Number.isInteger(valor);
  return `R$ ${valor.toLocaleString("pt-BR", {
    minimumFractionDigits: temCentavos ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}
