"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string; message?: string; email?: string };

const errorMessages: Record<string, string> = {
  invalid_credentials: "メールアドレスまたはパスワードが違います。",
  email_not_confirmed: "確認メールのリンクを開いてからログインしてください。",
  weak_password: "パスワードが短すぎるか、単純すぎます。",
  user_already_exists: "このメールアドレスは登録済みです。",
  email_address_not_authorized: "このメールアドレスには確認メールを送れません。",
  over_email_send_rate_limit:
    "確認メールの送信回数が上限に達しました。時間をおいて試してください。",
};

function toMessage(code: string | undefined) {
  return (
    errorMessages[code ?? ""] ?? "処理に失敗しました。もう一度試してください。"
  );
}

export async function authenticate(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const supabase = await createClient();

  if (formData.get("intent") === "signup") {
    const origin = (await headers()).get("origin");
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${origin}/auth/callback` },
    });
    if (error) return { error: toMessage(error.code), email };

    // メール確認が必要な設定では、この時点でセッションがない
    if (!data.session) {
      return { message: "確認メールを送りました。リンクを開いてください。", email };
    }
  } else {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return { error: toMessage(error.code), email };
  }

  redirect("/");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/login");
}