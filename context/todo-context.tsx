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
import { bacaTodos } from "@/lib/todo-api";
import type { PrioritasTodo, Todo } from "@/types/todo";

type TodoContextValue = {
  todos: Todo[];
  sedangMemuat: boolean;
  error: string | null;
  tambahTodo: (teks: string, prioritas: PrioritasTodo, tanggalDeadline: string) => void;
  ubahSelesai: (id: number) => void;
  hapusTodo: (id: number) => void;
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
    (teks: string, prioritas: PrioritasTodo, tanggalDeadline: string) => {
      setTodos((daftarLama) => [
        ...daftarLama,
        {
          id: Date.now(),
          teks,
          selesai: false,
          prioritas,
          tanggalDeadline,
        },
      ]);
    },
    [],
  );

  const ubahSelesai = useCallback((id: number) => {
    setTodos((daftarLama) =>
      daftarLama.map((todo) => (todo.id === id ? { ...todo, selesai: !todo.selesai } : todo)),
    );
  }, []);

  const hapusTodo = useCallback((id: number) => {
    setTodos((daftarLama) => daftarLama.filter((todo) => todo.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      todos,
      sedangMemuat,
      error,
      tambahTodo,
      ubahSelesai,
      hapusTodo,
    }),
    [todos, sedangMemuat, error, tambahTodo, ubahSelesai, hapusTodo],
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
