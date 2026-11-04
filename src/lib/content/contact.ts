import { contato } from "@/config/contato";
import { formatarPreco, type Leitura } from "@/lib/content/leituras";

/** Só os dígitos, com DDI e DDD. Ex.: 5511999999999 */
const numeroWhatsApp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

if (!numeroWhatsApp && process.env.NODE_ENV !== "production") {
  console.warn(
    "[Bia Tarot] NEXT_PUBLIC_WHATSAPP_NUMBER não está definido: os botões do WhatsApp ficam escondidos.",
  );
}

/** Link wa.me com a mensagem já escrita. Null se o número não estiver configurado. */
export function linkWhatsApp(mensagem?: string): string | null {
  if (!numeroWhatsApp) return null;
  const base = `https://wa.me/${numeroWhatsApp}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}

export function mensagemLeitura(leitura: Pick<Leitura, "titulo" | "preco">): string {
  return `Oi, Bia! Escolhi a leitura "${leitura.titulo}" (${formatarPreco(leitura.preco)}). Como faço o pedido?`;
}

export function linkInstagram(): string | null {
  const usuario = contato.instagram.replace(/^@/, "").trim();
  return usuario ? `https://instagram.com/${usuario}` : null;
}

export function linkLoja(): string | null {
  return contato.lojaEntreMundos.trim() || null;
}

/** Links de pedido usados pela página /servicos (antiga). */
export function getOrderLinks(serviceTitle?: string) {
  const links: { label: string; href: string }[] = [];
  const whatsapp = linkWhatsApp(
    serviceTitle
      ? `Oi, Bia! Escolhi a leitura "${serviceTitle}". Como faço o pedido?`
      : "Oi, Bia! Quero pedir uma leitura de tarô.",
  );
  if (whatsapp) links.push({ label: "Pedir pelo WhatsApp", href: whatsapp });
  return links;
}
