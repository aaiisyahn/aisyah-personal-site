"use client";

import { useState, type FormEvent } from "react";
import type { PrioritasTodo } from "@/types/todo";

export default function TodoForm({
  saatTambah,
}: {
  saatTambah: (teks: string, prioritas: PrioritasTodo, tanggalDeadline: string) => void;
}) {
  const [teks, setTeks] = useState("");
  const [prioritas, setPrioritas] = useState<PrioritasTodo>("sedang");
  const [tanggalDeadline, setTanggalDeadline] = useState("");

  const hariIni = new Date().toLocaleDateString("en-CA");

  function kirimForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const teksBersih = teks.trim();
    if (!teksBersih) return;

    saatTambah(teksBersih, prioritas, tanggalDeadline);

    setTeks("");
    setPrioritas("sedang");
    setTanggalDeadline("");
  }

  return (
    <form onSubmit={kirimForm} className="flex flex-col gap-3">
      <input
        type="text"
        value={teks}
        onChange={(event) => setTeks(event.target.value)}
        placeholder="Enter a task..."
        className="min-w-0 rounded-xl border border-[#E8D5D9] bg-[#FFFCFC] px-4 py-3 text-sm text-[#493B3E] outline-none placeholder:text-[#B5A5A8] focus:border-[#BD8994] focus:ring-2 focus:ring-[#F5E8EA]"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="prioritas" className="text-xs font-medium text-[#704C55]">
            Task Priority
          </label>

          <select
            id="prioritas"
            value={prioritas}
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
            onChange={(event) => setTanggalDeadline(event.target.value)}
            className="rounded-xl border border-[#E8D5D9] bg-[#FFFCFC] px-3 py-3 text-sm text-[#493B3E] outline-none focus:border-[#BD8994] focus:ring-2 focus:ring-[#F5E8EA]"
          />
        </div>
      </div>

      <button
        type="submit"
        className="rounded-xl bg-[#BD8994] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A97480]"
      >
        Add Task
      </button>
    </form>
  );
}
