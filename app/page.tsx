import { Suspense } from "react";
import { logout } from "./login/actions";
import { TodoForm } from "./todo-form";
import { TodoList } from "./todo-list";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl space-y-6 px-4 py-12">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Todo</h1>
        <form action={logout}>
          <button className="text-sm text-gray-600 hover:underline">
            ログアウト
          </button>
        </form>
      </header>
      <TodoForm />
      <Suspense fallback={<p className="text-gray-500">読み込み中…</p>}>
        <TodoList />
      </Suspense>
    </main>
  );
}