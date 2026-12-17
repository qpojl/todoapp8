"use client";

import { useActionState } from "react";
import { authenticate, type AuthState } from "./actions";

const initialState: AuthState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(
    authenticate,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">メールアドレス</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.email}
          required
          className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium">パスワード（8文字以上）</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          minLength={8}
          required
          className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2"
        />
      </label>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
      {state.message && (
        <p role="status" className="text-sm text-green-700">
          {state.message}
        </p>
      )}

      <div className="flex gap-2">
        <button
          name="intent"
          value="login"
          disabled={pending}
          className="flex-1 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          ログイン
        </button>
        <button
          name="intent"
          value="signup"
          disabled={pending}
          className="flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 hover:bg-gray-100 disabled:opacity-50"
        >
          新規登録
        </button>
      </div>
    </form>
  );
}