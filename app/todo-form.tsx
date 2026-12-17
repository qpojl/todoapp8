"use client";

import { useActionState } from "react";
import { addTodo, type AddTodoState } from "./actions";

const initialState: AddTodoState = {};

export function TodoForm() {
  const [state, formAction, pending] = useActionState(addTodo, initialState);

  return (
    <form action={formAction}>
      <div className="flex gap-2">
        <input
          name="title"
          aria-label="新しいTodo"
          placeholder="やることを入力"
          maxLength={100}
          required
          className="min-w-0 flex-1 rounded-md border border-gray-300 bg-white px-3 py-2"
        />
        <button
          disabled={pending}
          className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          追加
        </button>
      </div>
      {state.error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}