"use server";

import { refresh } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type AddTodoState = { error?: string };

export async function addTodo(
  _prevState: AddTodoState,
  formData: FormData,
): Promise<AddTodoState> {
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return { error: "内容を入力してください。" };
  if (title.length > 100) return { error: "100文字以内で入力してください。" };

  const supabase = await createClient();
  const { error } = await supabase.from("todos").insert({ title });
  if (error) {
    console.error(error);
    return { error: "追加できませんでした。もう一度試してください。" };
  }

  refresh();
  return {};
}

export async function toggleTodo(formData: FormData) {
  const id = Number(formData.get("id"));
  const isComplete = formData.get("is_complete") === "true";

  const supabase = await createClient();
  const { error } = await supabase
    .from("todos")
    .update({ is_complete: isComplete })
    .eq("id", id);
  if (error) throw new Error(`更新に失敗しました: ${error.message}`);

  refresh();
}

export async function deleteTodo(formData: FormData) {
  const id = Number(formData.get("id"));

  const supabase = await createClient();
  const { error } = await supabase.from("todos").delete().eq("id", id);
  if (error) throw new Error(`削除に失敗しました: ${error.message}`);

  refresh();
}