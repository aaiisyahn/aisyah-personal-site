"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  bacaTodos,
  tambahTodo as tambahTodoApi,
  editStatusTodo,
  editTodo as editTodoApi,
  deleteTodo as deleteTodoApi,
} from "@/lib/todo-api";
import type { PrioritasTodo, Todo } from "@/types/todo";

type TodoContextValue = {
  todos: Todo[];
  sedangMemuat: boolean;
  error: string | null;
  tambahTodo: (teks: string, prioritas: PrioritasTodo, tanggalDeadline: string) => Promise<void>;
  ubahSelesai: (id: number) => Promise<void>;
  editTodo: (id: number, teks: string) => Promise<void>;
  hapusTodo: (id: number) => Promise<void>;
};

const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function muatTodos() {
      try {
        const daftarApi = await bacaTodos("nami");

        setTodos(
          daftarApi.map((todo) => ({
            ...todo,
            prioritas: "sedang",
            tanggalDeadline: "",
          })),
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Gagal mengambil data Todo");
      } finally {
        setSedangMemuat(false);
      }
    }

    void muatTodos();
  }, []);

  const tambahTodo = useCallback(
    async (teks: string, prioritas: PrioritasTodo, tanggalDeadline: string) => {
      const todoBaru = await tambahTodoApi("nami", teks);

      setTodos((daftarLama) => [
        ...daftarLama,
        {
          ...todoBaru,
          prioritas,
          tanggalDeadline,
        },
      ]);
    },
    [],
  );

  const ubahSelesai = useCallback(
    async (id: number) => {
      const todoTarget = todos.find((todo) => todo.id === id);

      if (!todoTarget) return;

      const todoTerbaru = await editStatusTodo("nami", id, !todoTarget.selesai);

      setTodos((daftarLama) =>
        daftarLama.map((todo) => (todo.id === id ? { ...todo, ...todoTerbaru } : todo)),
      );
    },
    [todos],
  );

  const editTodo = useCallback(
    async (id: number, teks: string) => {
      const todoTarget = todos.find((todo) => todo.id === id);

      if (!todoTarget) return;

      const todoTerbaru = await editTodoApi("nami", id, {
        teks,
        selesai: todoTarget.selesai,
      });

      setTodos((daftarLama) =>
        daftarLama.map((todo) => (todo.id === id ? { ...todo, ...todoTerbaru } : todo)),
      );
    },
    [todos],
  );

  const hapusTodo = useCallback(async (id: number) => {
    await deleteTodoApi("nami", id);

    setTodos((daftarLama) => daftarLama.filter((todo) => todo.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      todos,
      sedangMemuat,
      error,
      tambahTodo,
      ubahSelesai,
      editTodo,
      hapusTodo,
    }),
    [todos, sedangMemuat, error, tambahTodo, ubahSelesai, editTodo, hapusTodo],
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodos() {
  const context = useContext(TodoContext);

  if (context === null) {
    throw new Error("useTodos harus dipakai di dalam TodoProvider");
  }

  return context;
}
