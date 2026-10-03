"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, getExpectedSessionToken, isCorrectPassword } from "./auth";

export interface SignInResult {
  ok: boolean;
  error?: string;
}

export async function signInAction(_prevState: SignInResult, formData: FormData): Promise<SignInResult> {
  const password = String(formData.get("password") ?? "");

  if (!isCorrectPassword(password)) {
    return { ok: false, error: "Senha incorreta." };
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, getExpectedSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });

  return { ok: true };
}

export async function signOutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
  redirect("/entrar");
}
