import Link from "next/link";
import { signOutAction } from "@/lib/admin/actions";

const adminLinks = [
  { href: "/admin", label: "Painel" },
  { href: "/admin/agenda", label: "Agenda" },
  { href: "/admin/blog", label: "Blog" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-surface-sunken">
      <header className="border-b border-border-subtle bg-surface-inverse">
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-3">
          <div className="flex items-center gap-8">
            <span className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-on-inverse">
              TrixBia Admin
            </span>
            <nav className="flex gap-6 font-body text-body-s font-semibold text-mauve-100">
              {adminLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors duration-fast ease-standard hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="font-body text-body-s text-mauve-100 transition-colors duration-fast ease-standard hover:text-white"
            >
              Ver site →
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="font-body text-body-s text-mauve-100 transition-colors duration-fast ease-standard hover:text-white"
              >
                Sair
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-content px-6 py-10">{children}</div>
    </div>
  );
}
