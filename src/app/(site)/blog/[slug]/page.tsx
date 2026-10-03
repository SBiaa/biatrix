import { marked } from "marked";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPublishedPostBySlug } from "@/lib/blog/queries";

function formatDate(date: Date | null): string {
  if (!date) return "";
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric" }).format(
    date,
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const bodyHtml = await marked.parse(post.bodyMarkdown);

  return (
    <article className="mx-auto max-w-content-narrow px-6 py-16 sm:py-20">
      <p className="text-caption text-text-muted">{formatDate(post.publishedAt)}</p>
      <h1 className="mt-2 font-display text-display-m leading-heading text-text-primary">
        {post.title}
      </h1>

      {post.coverImageUrl && (
        <div className="relative mt-8 h-64 w-full overflow-hidden rounded-md sm:h-96">
          <Image
            src={post.coverImageUrl}
            alt=""
            fill
            sizes="680px"
            className="object-cover"
            priority
          />
        </div>
      )}

      <div
        className="prose-post mt-8 text-body-m leading-body text-text-primary"
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
    </article>
  );
}
