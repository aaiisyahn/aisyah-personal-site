"use client";

import { useMemo } from "react";
import { useTodos } from "@/context/todo-context";
import TodoForm from "./todo-form";
import TodoList from "./todo-list";

export default function TodoApp() {
  const { todos, sedangMemuat, error, tambahTodo, ubahSelesai, hapusTodo } = useTodos();

  const jumlahBelumSelesai = useMemo(() => todos.filter((todo) => !todo.selesai).length, [todos]);

  const jumlahSelesai = useMemo(() => todos.filter((todo) => todo.selesai).length, [todos]);

  if (sedangMemuat) {
    return (
      <p className="py-10 text-center text-sm text-[#827477]">Memuat daftar tugas dari server...</p>
    );
  }

  if (error) {
    return (
      <p className="py-10 text-center text-sm text-red-600">Gagal memuat daftar tugas: {error}</p>
    );
  }

  return (
    <section className="space-y-5">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-[#E8D5D9] bg-[#F8EFF1] px-3 py-2.5">
          <p className="text-xs font-medium text-[#986875]">Completed tasks</p>
          <p className="mt-1 text-xl font-bold text-[#704C55]">{jumlahSelesai}</p>
        </div>

        <div className="rounded-lg border border-[#E8D5D9] bg-[#F8EFF1] px-3 py-2.5">
          <p className="text-xs font-medium text-[#986875]">Pending tasks</p>
          <p className="mt-1 text-xl font-bold text-[#704C55]">{jumlahBelumSelesai}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#F0DFE2] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-[#493B3E]">Add new task</h2>
          <p className="mt-1 text-xs text-[#827477]">
            Don&apos;t forget to set your task priority.
          </p>
        </div>

        <TodoForm saatTambah={tambahTodo} />
      </div>

      <h2 className="text-base font-semibold text-[#493B3E]">Task List</h2>

      <TodoList todos={todos} saatDicentang={ubahSelesai} saatDihapus={hapusTodo} />
    </section>
  );
}
