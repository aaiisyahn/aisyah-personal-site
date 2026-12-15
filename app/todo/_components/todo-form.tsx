"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import type { PrioritasTodo } from "@/types/todo";

type TodoFormValues = {
  teks: string;
};

export default function TodoForm({
  saatTambah,
}: {
  saatTambah: (teks: string, prioritas: PrioritasTodo, tanggalDeadline: string) => Promise<void>;
}) {
  const [prioritas, setPrioritas] = useState<PrioritasTodo>("sedang");
  const [tanggalDeadline, setTanggalDeadline] = useState("");

  const hariIni = new Date().toLocaleDateString("en-CA");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TodoFormValues>({
    defaultValues: { teks: "" },
  });

  async function kirimForm(data: TodoFormValues) {
    try {
      await saatTambah(data.teks.trim(), prioritas, tanggalDeadline);

      reset();
      setPrioritas("sedang");
      setTanggalDeadline("");
    } catch (err) {
      setError("root.server", {
        type: "server",
        message: err instanceof Error ? err.message : "Gagal menyimpan Todo.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(kirimForm)} noValidate className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <input
          type="text"
          {...register("teks", {
            required: "Tulis Todo terlebih dahulu.",
            validate: (nilai) => nilai.trim().length >= 3 || "Todo minimal 3 karakter.",
          })}
          aria-invalid={Boolean(errors.teks)}
          aria-describedby={errors.teks ? "teks-error" : undefined}
          disabled={isSubmitting}
          placeholder="Enter a task..."
          className="min-w-0 rounded-xl border border-[#E8D5D9] bg-[#FFFCFC] px-4 py-3 text-sm text-[#493B3E] outline-none placeholder:text-[#B5A5A8] focus:border-[#BD8994] focus:ring-2 focus:ring-[#F5E8EA]"
        />

        {errors.teks && (
          <p id="teks-error" role="alert" className="text-sm text-red-600">
            {errors.teks.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="prioritas" className="text-xs font-medium text-[#704C55]">
            Task Priority
          </label>

          <select
            id="prioritas"
            value={prioritas}
            disabled={isSubmitting}
            onChange={(event) => setPrioritas(event.target.value as PrioritasTodo)}
            className="rounded-xl border border-[#E8D5D9] bg-[#FFFCFC] px-3 py-3 text-sm text-[#493B3E] outline-none focus:border-[#BD8994]"
          >
            <option value="rendah">Low</option>
            <option value="sedang">Medium</option>
            <option value="tinggi">High</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="tanggalDeadline" className="text-xs font-medium text-[#704C55]">
            Due date (optional)
          </label>

          <input
            id="tanggalDeadline"
            type="date"
            value={tanggalDeadline}
            min={hariIni}
            disabled={isSubmitting}
            onChange={(event) => setTanggalDeadline(event.target.value)}
            className="rounded-xl border border-[#E8D5D9] bg-[#FFFCFC] px-3 py-3 text-sm text-[#493B3E] outline-none focus:border-[#BD8994] focus:ring-2 focus:ring-[#F5E8EA]"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-xl bg-[#BD8994] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A97480] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Mengirim..." : "Add Task"}
      </button>

      {errors.root?.server && (
        <p role="alert" className="text-sm text-red-600">
          {errors.root.server.message}
        </p>
      )}
    </form>
  );
}
