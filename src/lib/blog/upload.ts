"use server";

import { put } from "@vercel/blob";

export interface UploadResult {
  ok: boolean;
  url?: string;
  error?: string;
}

const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export async function uploadCoverImageAction(formData: FormData): Promise<UploadResult> {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: "Nenhum arquivo enviado." };
  }
  if (!file.type.startsWith("image/")) {
    return { ok: false, error: "Envie um arquivo de imagem." };
  }
  if (file.size > MAX_SIZE_BYTES) {
    return { ok: false, error: "Imagem muito grande (máximo 5 MB)." };
  }

  const blob = await put(`blog-covers/${Date.now()}-${file.name}`, file, {
    access: "public",
    addRandomSuffix: true,
  });

  return { ok: true, url: blob.url };
}
