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

// Fungsi umum untuk mengirim request ke API.
async function kirimRequest(alamat: string, init?: RequestInit): Promise<Response> {
  const res = await fetch(`${API_URL}${alamat}`, init);

  if (!res.ok) {
    let pesan = `Request gagal (${res.status})`;
    const data = await res.json().catch(() => null);

    if (data && data.error) {
      pesan = data.error;
    }

    throw new Error(pesan);
  }

  return res;
}

// Mengambil daftar Todo dari server.
export async function bacaTodos(owner: string): Promise<TodoApi[]> {
  const res = await kirimRequest(`/api/todos?owner=${owner}`);

  const data: DaftarTodos = await res.json();
  return data.todos;
}

// Membuat Todo baru di server.
export async function tambahTodo(owner: string, teks: string): Promise<TodoApi> {
  const res = await kirimRequest(`/api/todos?owner=${owner}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ teks }),
  });

  const data: TodoApi = await res.json();
  return data;
}

// Mengubah status selesai Todo di server.
export async function editStatusTodo(
  owner: string,
  id: number,
  selesai: boolean,
): Promise<TodoApi> {
  const res = await kirimRequest(`/api/todos/${id}?owner=${owner}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ selesai }),
  });

  const data: TodoApi = await res.json();
  return data;
}

// Mengedit teks dan status Todo di server.
export async function editTodo(
  owner: string,
  id: number,
  todo: { teks: string; selesai: boolean },
): Promise<TodoApi> {
  const res = await kirimRequest(`/api/todos/${id}?owner=${owner}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      teks: todo.teks,
      selesai: todo.selesai,
    }),
  });

  const data: TodoApi = await res.json();
  return data;
}

// Menghapus Todo dari server.
export async function deleteTodo(owner: string, id: number): Promise<void> {
  await kirimRequest(`/api/todos/${id}?owner=${owner}`, {
    method: "DELETE",
  });
}
