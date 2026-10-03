/** Preencha para os botões de pedido aparecerem no site. */
export const contact = {
  /** Usuário do Instagram, sem @. Ex.: "biatrixtarot" */
  instagramHandle: "",
  /** WhatsApp com DDI e DDD, só dígitos. Ex.: "5511999999999" */
  whatsappNumber: "",
};

export function getOrderLinks(serviceTitle?: string) {
  const links: { label: string; href: string }[] = [];

  if (contact.instagramHandle) {
    links.push({
      label: "Pedir pelo Instagram",
      href: `https://ig.me/m/${contact.instagramHandle}`,
    });
  }

  if (contact.whatsappNumber) {
    const text = serviceTitle
      ? `Oi! Quero pedir a tiragem "${serviceTitle}".`
      : "Oi! Quero pedir uma leitura de tarô.";
    links.push({
      label: "Pedir pelo WhatsApp",
      href: `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`,
    });
  }

  return links;
}
