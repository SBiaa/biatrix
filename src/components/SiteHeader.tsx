import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border-subtle bg-surface-canvas/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-3">
        <Image
          src="/brand/logo/trixbia-logo-full.png"
          alt="TrixBia"
          width={2793}
          height={2174}
          priority
          className="h-9 w-auto"
        />
        <span className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
          Mapa Astral
        </span>
      </div>
    </header>
  );
}
