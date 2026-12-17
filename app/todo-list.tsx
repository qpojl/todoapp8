import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { deleteTodo, toggleTodo } from "./actions";

export async function TodoList() {
  await connection();

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("todos")
    .select("id, title, is_complete")
    .order("id", { ascending: false });

  if (error) throw new Error(`取得に失敗しました: ${error.message}`);
  if (data.length === 0) {
    return <p className="text-gray-500">Todoはまだありません。</p>;
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-md border border-gray-200 bg-white">
      {data.map((todo) => (
        <li key={todo.id} className="flex items-center gap-3 px-4 py-3">
          <form action={toggleTodo}>
            <input type="hidden" name="id" value={todo.id} />
            <input
              type="hidden"
              name="is_complete"
              value={String(!todo.is_complete)}
            />
            <button
              role="checkbox"
              aria-checked={todo.is_complete}
              aria-label={`${todo.title}を完了にする`}
              className="grid size-6 place-items-center rounded border border-gray-400 text-sm aria-checked:border-blue-600 aria-checked:bg-blue-600 aria-checked:text-white"
            >
              {todo.is_complete ? "✓" : ""}
            </button>
          </form>
          <span
            className={`min-w-0 flex-1 break-words ${
              todo.is_complete ? "text-gray-400 line-through" : ""
            }`}
          >
            {todo.title}
          </span>
          <form action={deleteTodo}>
            <input type="hidden" name="id" value={todo.id} />
            <button
              aria-label={`${todo.title}を削除`}
              className="text-sm text-red-600 hover:underline"
            >
              削除
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}