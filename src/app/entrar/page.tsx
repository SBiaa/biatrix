"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signInAction, type SignInResult } from "@/lib/admin/actions";

const initialState: SignInResult = { ok: false };

export default function SignInPage() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(signInAction, initialState);

  useEffect(() => {
    if (state.ok) {
      router.push("/admin");
      router.refresh();
    }
  }, [state.ok, router]);

  return (
    <div className="flex min-h-full items-center justify-center bg-surface-sunken px-6 py-16">
      <form
        action={formAction}
        className="w-full max-w-sm space-y-4 rounded-md border border-border-subtle bg-surface-card p-8 shadow-sm"
      >
        <div className="text-center">
          <p className="font-accent text-eyebrow uppercase tracking-eyebrow text-text-muted">
            ✦ Admin
          </p>
          <h1 className="mt-2 font-display text-heading-l text-text-primary">Entrar</h1>
        </div>
        <label className="block">
          <span className="mb-1.5 block text-body-s font-semibold text-text-primary">Senha</span>
          <input
            type="password"
            name="password"
            required
            autoFocus
            className="w-full rounded-sm border-[1.5px] border-border-default bg-surface-card px-3.5 py-3 font-body text-body-m text-text-primary outline-none transition-colors duration-fast ease-standard focus:border-border-focus"
          />
        </label>
        {state.error && <p className="text-body-s text-state-danger">{state.error}</p>}
        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-full bg-accent-primary px-6 py-3 font-body text-body-m font-semibold text-white transition-all duration-fast ease-standard hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isPending ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
