import { PostEditor } from "@/components/admin/PostEditor";

export default function NewPostPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
          ✦ Blog
        </p>
        <h1 className="mt-2 font-display text-display-m text-text-primary">Novo post</h1>
      </div>
      <PostEditor />
    </div>
  );
}
