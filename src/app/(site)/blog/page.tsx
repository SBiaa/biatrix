import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/blog/queries";

export const metadata: Metadata = {
  title: "Blog",
  description: "Textos sobre tarô, astrologia e rituais, direto da Bia Tarot.",
};

function formatDate(date: Date | null): string {
  if (!date) return "";
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric" }).format(
    date,
  );
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="mx-auto max-w-content-narrow px-6 py-16 sm:py-20">
      <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">✦ Blog</p>
      <h1 className="mt-3 font-display text-display-m leading-heading text-text-primary">
        Palavras sob a lua
      </h1>

      {posts.length === 0 ? (
        <p className="mt-10 text-body-m text-text-secondary">
          Nenhum post publicado ainda. Volte em breve.
        </p>
      ) : (
        <div className="mt-12 space-y-8">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="block rounded-md border border-border-subtle bg-surface-card shadow-sm transition-all duration-fast ease-standard hover:-translate-y-px hover:shadow-md sm:flex sm:items-stretch"
            >
              {post.coverImageUrl && (
                <div className="relative h-48 w-full overflow-hidden rounded-t-md sm:h-auto sm:w-56 sm:shrink-0 sm:rounded-l-md sm:rounded-tr-none">
                  <Image
                    src={post.coverImageUrl}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 224px, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <p className="text-caption text-text-muted">{formatDate(post.publishedAt)}</p>
                <h2 className="mt-1 font-display text-heading-m text-text-primary">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="mt-2 text-body-s leading-body text-text-secondary">
                    {post.excerpt}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
