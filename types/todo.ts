export type PrioritasTodo = "rendah" | "sedang" | "tinggi";

export type Todo = {
  id: number;
  teks: string;
  selesai: boolean;
  prioritas: PrioritasTodo;
  tanggalDeadline: string;
};

export type TodoApi = {
  id: number;
  teks: string;
  selesai: boolean;
};

export type FilterTodo = "semua" | "belum" | "selesai";
