import { Suspense } from "react";
import { LoginForm } from "./login-form";

type Props = { searchParams: Promise<{ error?: string }> };

export default function LoginPage({ searchParams }: Props) {
  return (
    <main className="mx-auto max-w-sm space-y-6 px-4 py-16">
      <h1 className="text-2xl font-bold">ログイン</h1>
      <Suspense>
        <CallbackError searchParams={searchParams} />
      </Suspense>
      <LoginForm />
    </main>
  );
}

async function CallbackError({ searchParams }: Props) {
  const { error } = await searchParams;
  if (!error) return null;

  return (
    <p role="alert" className="text-sm text-red-600">
      メールの確認を完了できませんでした。ログインを試してください。
    </p>
  );
}