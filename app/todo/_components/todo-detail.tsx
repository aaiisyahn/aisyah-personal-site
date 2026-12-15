"use client";

import { useRouter } from "next/navigation";
import { useTodos } from "@/context/todo-context";

const gayaPrioritas = {
  rendah: {
    label: "Low",
    warna: "bg-[#DCFCE7] text-[#166534]",
  },
  sedang: {
    label: "Medium",
    warna: "bg-[#FEF3C7] text-[#854D0E]",
  },
  tinggi: {
    label: "High",
    warna: "bg-[#FEE2E2] text-[#991B1B]",
  },
};

export default function TodoDetail({ id }: { id: string }) {
  const router = useRouter();
  const { todos, sedangMemuat, error } = useTodos();

  const todo = todos.find((item) => String(item.id) === id);

  if (sedangMemuat) {
    return (
      <p className="py-10 text-center text-sm text-[#827477]">Memuat detail tugas dari server...</p>
    );
  }

  if (error) {
    return (
      <p className="py-10 text-center text-sm text-red-600">Gagal memuat detail tugas: {error}</p>
    );
  }

  if (!todo) {
    return (
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#E8D5D9] bg-white p-10 text-center">
        <h1 className="text-xl font-semibold text-[#493B3E]">Task Not Found</h1>
        <button
          onClick={() => router.back()}
          className="mt-5 text-sm font-medium text-[#986875] hover:text-[#704C55]"
        >
          ← Back to Tasks
        </button>
      </div>
    );
  }

  const prioritas = gayaPrioritas[todo.prioritas];

  const tanggal = todo.tanggalDeadline
    ? new Date(`${todo.tanggalDeadline}T00:00:00`).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "No due date";

  return (
    <section className="mx-auto w-full max-w-2xl space-y-6">
      <button
        onClick={() => router.back()}
        className="text-base font-medium text-[#986875] transition hover:text-[#704C55]"
      >
        ← Back to Tasks
      </button>

      <div className="w-full overflow-hidden rounded-2xl border border-[#E8D5D9] bg-white shadow-sm">
        <div className="border-b border-[#F0DFE2] bg-[#F8EFF1] px-8 py-8 sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#986875]">
            Task Details
          </p>

          <h1 className="mt-3 break-words text-3xl font-bold text-[#493B3E]">{todo.teks}</h1>
        </div>

        <div className="divide-y divide-[#F0DFE2] px-8 sm:px-10">
          <div className="flex items-center justify-between gap-6 py-7">
            <p className="text-base font-medium text-[#827477]">Status</p>
            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                todo.selesai ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#F1E4E5] text-[#986875]"
              }`}
            >
              {todo.selesai ? "Completed" : "Pending"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-6 py-7">
            <p className="text-base font-medium text-[#827477]">Priority</p>
            <span className={`rounded-full px-4 py-2 text-sm font-semibold ${prioritas.warna}`}>
              {prioritas.label}
            </span>
          </div>

          <div className="flex items-center justify-between gap-6 py-7">
            <p className="text-base font-medium text-[#827477]">Due Date</p>
            <p className="text-base font-semibold text-[#493B3E]">{tanggal}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
