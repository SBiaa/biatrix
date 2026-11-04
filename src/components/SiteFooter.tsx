import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="bg-surface-sunken px-6 py-12 text-center">
      <Image
        src="/brand/illustrations/moon-phases.png"
        alt=""
        width={1690}
        height={135}
        className="mx-auto mb-5 w-56 opacity-80"
      />
      <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
        © Bia Tarot · Feito sob a lua
      </p>
    </footer>
  );
}
