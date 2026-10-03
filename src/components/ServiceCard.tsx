import Link from "next/link";

export interface ServiceCardProps {
  eyebrow: string;
  title: string;
  description: string;
  price?: string;
  href?: string;
}

export function ServiceCard({ eyebrow, title, description, price, href }: ServiceCardProps) {
  const content = (
    <div className="flex h-full flex-col rounded-md border border-border-subtle bg-surface-card p-6 shadow-sm transition-all duration-fast ease-standard hover:-translate-y-px hover:shadow-md">
      <span className="inline-flex w-fit items-center rounded-full bg-ink-100 px-3 py-1 font-accent text-caption uppercase tracking-eyebrow text-ink-950">
        {eyebrow}
      </span>
      <h3 className="mt-4 font-display text-heading-l text-text-primary">{title}</h3>
      <p className="mt-2 flex-1 text-body-m leading-body text-text-secondary">{description}</p>
      {price && (
        <p className="mt-4 font-display text-heading-m text-accent-primary">{price}</p>
      )}
    </div>
  );

  if (!href) return content;

  return (
    <Link href={href} className="block h-full">
      {content}
    </Link>
  );
}
