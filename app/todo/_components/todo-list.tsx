import { memo } from "react";
import type { Todo } from "@/types/todo";
import TodoItem from "./todo-item";

function TodoList({
  todos,
  saatDicentang,
  saatDihapus,
}: {
  todos: Todo[];
  saatDicentang: (id: number) => Promise<void>;
  saatDihapus: (id: number) => Promise<void>;
}) {
  if (todos.length === 0) {
    return (
      <p className="mt-6 rounded-xl border border-[#E8C6CC] bg-white p-6 text-center text-sm text-[#827477]">
        Belum ada tugas. Yuk, tambahkan tugas pertamamu!
      </p>
    );
  }

  return (
    <ul className="mt-5 flex flex-col gap-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          saatDicentang={saatDicentang}
          saatDihapus={saatDihapus}
        />
      ))}
    </ul>
  );
}

export default memo(TodoList);
