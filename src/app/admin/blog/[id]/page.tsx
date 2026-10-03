import { notFound } from "next/navigation";
import { PostEditor } from "@/components/admin/PostEditor";
import { getPostById } from "@/lib/blog/queries";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();

  return (
    <div className="space-y-6">
      <div>
        <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
          ✦ Blog
        </p>
        <h1 className="mt-2 font-display text-display-m text-text-primary">Editar post</h1>
      </div>
      <PostEditor
        post={{
          id: post.id,
          title: post.title,
          excerpt: post.excerpt,
          coverImageUrl: post.coverImageUrl,
          bodyMarkdown: post.bodyMarkdown,
          published: post.published,
        }}
      />
    </div>
  );
}
