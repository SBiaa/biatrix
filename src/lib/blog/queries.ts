import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { posts } from "@/db/schema";

export async function getPublishedPosts() {
  const db = getDb();
  return db
    .select()
    .from(posts)
    .where(eq(posts.published, true))
    .orderBy(desc(posts.publishedAt));
}

export async function getPublishedPostBySlug(slug: string) {
  const db = getDb();
  const [post] = await db
    .select()
    .from(posts)
    .where(eq(posts.slug, slug))
    .limit(1);
  return post && post.published ? post : undefined;
}

/** All posts (published or not), for the admin list. */
export async function getAllPosts() {
  const db = getDb();
  return db.select().from(posts).orderBy(desc(posts.createdAt));
}

export async function getPostById(id: string) {
  const db = getDb();
  const [post] = await db.select().from(posts).where(eq(posts.id, id)).limit(1);
  return post;
}
