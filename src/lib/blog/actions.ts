"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { posts } from "@/db/schema";
import { slugify } from "./slugify";

export interface PostInput {
  title: string;
  excerpt: string;
  coverImageUrl: string;
  bodyMarkdown: string;
  published: boolean;
}

export interface PostActionResult {
  ok: boolean;
  error?: string;
  slug?: string;
}

function revalidateBlog(slug?: string) {
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
}

export async function createPostAction(input: PostInput): Promise<PostActionResult> {
  const title = input.title.trim();
  if (!title) return { ok: false, error: "Título é obrigatório." };

  const db = getDb();
  const slug = slugify(title);

  const [existing] = await db.select({ id: posts.id }).from(posts).where(eq(posts.slug, slug));
  if (existing) {
    return { ok: false, error: "Já existe um post com esse título/slug." };
  }

  await db.insert(posts).values({
    slug,
    title,
    excerpt: input.excerpt.trim() || null,
    coverImageUrl: input.coverImageUrl.trim() || null,
    bodyMarkdown: input.bodyMarkdown,
    published: input.published,
    publishedAt: input.published ? new Date() : null,
  });

  revalidateBlog(slug);
  return { ok: true, slug };
}

export async function updatePostAction(
  id: string,
  input: PostInput,
): Promise<PostActionResult> {
  const title = input.title.trim();
  if (!title) return { ok: false, error: "Título é obrigatório." };

  const db = getDb();
  const [current] = await db.select().from(posts).where(eq(posts.id, id)).limit(1);
  if (!current) return { ok: false, error: "Post não encontrado." };

  const becamePublished = input.published && !current.published;

  await db
    .update(posts)
    .set({
      title,
      excerpt: input.excerpt.trim() || null,
      coverImageUrl: input.coverImageUrl.trim() || null,
      bodyMarkdown: input.bodyMarkdown,
      published: input.published,
      publishedAt: becamePublished ? new Date() : current.publishedAt,
      updatedAt: new Date(),
    })
    .where(eq(posts.id, id));

  revalidateBlog(current.slug);
  return { ok: true, slug: current.slug };
}

export async function deletePostAction(id: string): Promise<PostActionResult> {
  const db = getDb();
  const [current] = await db.select().from(posts).where(eq(posts.id, id)).limit(1);
  if (!current) return { ok: false, error: "Post não encontrado." };

  await db.delete(posts).where(eq(posts.id, id));
  revalidateBlog(current.slug);
  return { ok: true };
}
