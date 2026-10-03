import { getOrderLinks } from "@/lib/content/contact";

export function OrderButtons({
  serviceTitle,
  tone = "light",
}: {
  serviceTitle?: string;
  tone?: "light" | "dark";
}) {
  const links = getOrderLinks(serviceTitle);
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {links.map((link, index) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            index === 0
              ? "rounded-full bg-accent-primary px-6 py-3 font-body text-body-m font-semibold text-white transition-all duration-fast ease-standard hover:-translate-y-px hover:brightness-110"
              : tone === "dark"
                ? "rounded-full border-[1.5px] border-mauve-100 px-6 py-3 font-body text-body-m font-semibold text-text-on-inverse transition-all duration-fast ease-standard hover:-translate-y-px hover:bg-white/5"
                : "rounded-full border-[1.5px] border-border-strong px-6 py-3 font-body text-body-m font-semibold text-text-primary transition-all duration-fast ease-standard hover:-translate-y-px hover:bg-surface-sunken"
          }
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
