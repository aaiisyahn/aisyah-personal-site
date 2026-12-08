import type { TodoApi } from "@/types/todo";

// Alamat API untuk latihan ini.
export const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL belum diatur");
}

// Jawaban API berisi daftar Todo dan informasi halaman.
export type DaftarTodos = {
  todos: TodoApi[];
  total: number;
  page: number;
  limit: number;
  totalHalaman: number;
};

export async function bacaTodos(owner: string): Promise<TodoApi[]> {
  const res = await fetch(`${API_URL}/api/todos?owner=${owner}`);

  if (!res.ok) {
    throw new Error(`Server menjawab ${res.status}`);
  }

  const data: DaftarTodos = await res.json();
  return data.todos;
}
