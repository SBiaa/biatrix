"use client";

import { marked } from "marked";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  createPostAction,
  deletePostAction,
  type PostInput,
  updatePostAction,
} from "@/lib/blog/actions";
import { uploadCoverImageAction } from "@/lib/blog/upload";

export interface PostEditorProps {
  post?: {
    id: string;
    title: string;
    excerpt: string | null;
    coverImageUrl: string | null;
    bodyMarkdown: string;
    published: boolean;
  };
}

const fieldClass =
  "w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3.5 py-3 font-body text-body-m text-text-primary outline-none transition-colors duration-fast ease-standard focus:border-border-focus";

export function PostEditor({ post }: PostEditorProps) {
  const router = useRouter();
  const [title, setTitle] = useState(post?.title ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [coverImageUrl, setCoverImageUrl] = useState(post?.coverImageUrl ?? "");
  const [bodyMarkdown, setBodyMarkdown] = useState(post?.bodyMarkdown ?? "");
  const [published, setPublished] = useState(post?.published ?? false);
  const [showPreview, setShowPreview] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const previewHtml = useMemo(() => {
    if (!showPreview) return "";
    return marked.parse(bodyMarkdown, { async: false });
  }, [bodyMarkdown, showPreview]);

  async function handleCoverUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.set("file", file);
    const result = await uploadCoverImageAction(formData);

    setIsUploading(false);

    if (!result.ok || !result.url) {
      setError(result.error ?? "Falha no upload da imagem.");
      return;
    }
    setCoverImageUrl(result.url);
  }

  async function handleSave(publishNow?: boolean) {
    setError(null);
    setIsSaving(true);

    const input: PostInput = {
      title,
      excerpt,
      coverImageUrl,
      bodyMarkdown,
      published: publishNow ?? published,
    };

    const result = post
      ? await updatePostAction(post.id, input)
      : await createPostAction(input);

    setIsSaving(false);

    if (!result.ok) {
      setError(result.error ?? "Não foi possível salvar o post.");
      return;
    }

    setPublished(input.published);
    router.push("/admin/blog");
    router.refresh();
  }

  async function handleDelete() {
    if (!post) return;
    if (!confirm("Excluir este post? Essa ação não pode ser desfeita.")) return;

    setIsSaving(true);
    const result = await deletePostAction(post.id);
    setIsSaving(false);

    if (!result.ok) {
      setError(result.error ?? "Não foi possível excluir.");
      return;
    }

    router.push("/admin/blog");
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <label className="block">
        <span className="mb-1.5 block text-body-s font-semibold text-text-primary">Título</span>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className={fieldClass}
          required
        />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-body-s font-semibold text-text-primary">
          Resumo (aparece na listagem do blog)
        </span>
        <textarea
          value={excerpt}
          onChange={(event) => setExcerpt(event.target.value)}
          rows={2}
          className={fieldClass}
        />
      </label>

      <div>
        <span className="mb-1.5 block text-body-s font-semibold text-text-primary">
          Imagem de capa
        </span>
        <div className="flex items-center gap-4">
          {coverImageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverImageUrl}
              alt=""
              className="h-20 w-32 rounded-sm border border-border-subtle object-cover"
            />
          )}
          <label className="cursor-pointer rounded-full border-[1.5px] border-border-strong px-4 py-2 font-body text-body-s font-semibold text-text-primary transition-colors duration-fast ease-standard hover:bg-surface-sunken">
            {isUploading ? "Enviando..." : coverImageUrl ? "Trocar imagem" : "Enviar imagem"}
            <input
              type="file"
              accept="image/*"
              onChange={handleCoverUpload}
              disabled={isUploading}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-body-s font-semibold text-text-primary">
            Texto (Markdown: **negrito**, _itálico_, ## título, - lista)
          </span>
          <button
            type="button"
            onClick={() => setShowPreview((value) => !value)}
            className="text-body-s font-semibold text-accent-primary hover:underline"
          >
            {showPreview ? "Editar" : "Ver preview"}
          </button>
        </div>
        {showPreview ? (
          <div
            className="prose-post min-h-64 rounded-sm border-[1.5px] border-border-default bg-surface-card p-4"
            dangerouslySetInnerHTML={{ __html: previewHtml }}
          />
        ) : (
          <textarea
            value={bodyMarkdown}
            onChange={(event) => setBodyMarkdown(event.target.value)}
            rows={16}
            className={`${fieldClass} font-mono`}
          />
        )}
      </div>

      {error && <p className="text-body-s text-state-danger">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => handleSave(false)}
          disabled={isSaving}
          className="rounded-full border-[1.5px] border-border-strong px-5 py-2.5 font-body text-body-s font-semibold text-text-primary transition-colors duration-fast ease-standard hover:bg-surface-sunken disabled:opacity-45"
        >
          Salvar rascunho
        </button>
        <button
          type="button"
          onClick={() => handleSave(true)}
          disabled={isSaving}
          className="rounded-full bg-accent-primary px-5 py-2.5 font-body text-body-s font-semibold text-white transition-all duration-fast ease-standard hover:brightness-110 disabled:opacity-45"
        >
          {published ? "Salvar" : "Publicar"}
        </button>
        {post && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isSaving}
            className="ml-auto text-body-s font-semibold text-state-danger hover:underline disabled:opacity-45"
          >
            Excluir post
          </button>
        )}
      </div>
    </div>
  );
}
