import { precos } from "@/config/precos";

export interface Service {
  slug: string;
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  whatYouGet: string;
  cards: string;
  audioDuration: string;
  priceBRL: number;
  featured?: boolean;
}

export const launchPriceNote = "Preço de estreia · válido no primeiro mês de lançamento";

export const deliveryDeadline = "3 dias";

export const services: Service[] = [
  {
    slug: "uma-pergunta-ao-universo",
    eyebrow: "Porta de entrada",
    title: "Uma Pergunta ao Universo",
    tagline: "Uma dúvida engasgada, uma resposta direta ao ponto.",
    description:
      "Quando existe UMA pergunta rodando na sua cabeça e você só quer saber o que as cartas têm a dizer. Sem enrolação. É a leitura mais rápida e acessível, perfeita pra conhecer o trabalho.",
    whatYouGet:
      "Um áudio objetivo respondendo à sua pergunta: a situação, o que está influenciando e pra onde a energia aponta.",
    cards: "3 cartas",
    audioDuration: "5 a 8 min de áudio",
    priceBRL: precos.umaPerguntaAoUniverso,
  },
  {
    slug: "leitura-do-coracao",
    eyebrow: "Amor",
    title: "Leitura do Coração",
    tagline: "Pra aquela relação que tira o sono.",
    description:
      "Tudo que mexe com o coração: amor, relacionamentos, sentimentos. Um mergulho só nessa área, sem desviar do que realmente importa.",
    whatYouGet:
      "Um áudio aprofundado sobre como você está, a dinâmica da relação, o que está travando e um conselho das cartas sobre o caminho.",
    cards: "5 a 7 cartas",
    audioDuration: "15 a 20 min de áudio",
    priceBRL: precos.leituraDoCoracao,
  },
  {
    slug: "panorama",
    eyebrow: "Leitura completa",
    title: "Panorama",
    tagline: "Um raio-x das energias ao redor da sua vida agora.",
    description:
      "Olha os vários cantos da sua vida (amor, trabalho e finanças, espiritualidade) e fecha com um conselho geral. É a leitura mais longa e profunda.",
    whatYouGet:
      "Um panorama de pra onde as coisas estão caminhando e o que merece a sua atenção, em áudio, pra ouvir quantas vezes quiser.",
    cards: "7 a 10 cartas",
    audioDuration: "25 a 35 min de áudio",
    priceBRL: precos.panorama,
    featured: true,
  },
];

export function formatPrice(priceBRL: number): string {
  return `R$ ${priceBRL}`;
}

export const howItWorksSteps = [
  {
    title: "Escolha a tiragem",
    description: "Veja qual das três combina com a sua dúvida de agora.",
  },
  {
    title: "Mande sua pergunta",
    description:
      "Chame no Instagram ou no WhatsApp pra combinar o pagamento e enviar a pergunta e o contexto.",
  },
  {
    title: "Receba o áudio",
    description: `Em até ${deliveryDeadline} a leitura chega gravada. Você ouve quando quiser, quantas vezes quiser. Sem hora marcada.`,
  },
];
