import Link from "next/link";
import { getAllPosts } from "@/lib/blog/queries";

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).format(
    date,
  );
}

export default async function AdminBlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
            ✦ Blog
          </p>
          <h1 className="mt-2 font-display text-display-m text-text-primary">Posts</h1>
        </div>
        <Link
          href="/admin/blog/novo"
          className="rounded-full bg-accent-primary px-5 py-2.5 font-body text-body-s font-semibold text-white transition-all duration-fast ease-standard hover:brightness-110"
        >
          Novo post
        </Link>
      </div>

      <div className="overflow-x-auto rounded-md border border-border-subtle bg-surface-card shadow-sm">
        <table className="min-w-full divide-y divide-border-subtle text-body-s">
          <thead className="bg-surface-sunken">
            <tr>
              <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Título</th>
              <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">Status</th>
              <th className="px-4 py-2.5 text-left font-semibold text-text-secondary">
                Atualizado
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {posts.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-text-muted">
                  Nenhum post ainda.
                </td>
              </tr>
            )}
            {posts.map((post) => (
              <tr key={post.id}>
                <td className="px-4 py-2.5">
                  <Link
                    href={`/admin/blog/${post.id}`}
                    className="font-semibold text-text-primary hover:text-accent-primary"
                  >
                    {post.title}
                  </Link>
                </td>
                <td className="px-4 py-2.5">
                  <span className={post.published ? "text-state-success" : "text-text-muted"}>
                    {post.published ? "Publicado" : "Rascunho"}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-text-secondary">
                  {formatDate(post.updatedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
