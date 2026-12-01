import Link from "next/link";
import { memo } from "react";
import { GAYA_PRIORITAS } from "@/constants/todo";
import type { Todo } from "@/types/todo";
import { formatTanggal } from "@/utils/tanggal";

function TodoItem({
  todo,
  saatDicentang,
  saatDihapus,
}: {
  todo: Todo;
  saatDicentang: (id: number) => void;
  saatDihapus: (id: number) => void;
}) {
  const prioritas = GAYA_PRIORITAS[todo.prioritas];

  return (
    <li
      className={`flex overflow-hidden rounded-xl border shadow-sm transition hover:shadow-md ${prioritas.card}`}
    >
      <div className={`w-1.5 shrink-0 ${prioritas.panel}`} />

      <div className="flex min-w-0 flex-1 items-center gap-3 p-4">
        <input
          type="checkbox"
          checked={todo.selesai}
          onChange={() => saatDicentang(todo.id)}
          className="size-4 shrink-0 cursor-pointer accent-[#BD8994]"
          aria-label={`Tandai ${todo.teks} sebagai selesai`}
        />

        <div className="min-w-0 flex-1">
          <Link
            href={`/todo/${todo.id}`}
            className={`font-medium hover:underline ${
              todo.selesai ? "text-[#A69A9D] line-through" : "text-[#493B3E]"
            }`}
          >
            {todo.teks}
          </Link>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${prioritas.badge}`}>
              {prioritas.label}
            </span>

            {todo.tanggalDeadline && (
              <span className="inline-flex items-center gap-1.5 text-xs text-[#827477]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="size-3.5"
                >
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M16 3v4M8 3v4M3 10h18" />
                </svg>
                {formatTanggal(todo.tanggalDeadline)}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => saatDihapus(todo.id)}
          aria-label={`Hapus tugas ${todo.teks}`}
          title="Hapus tugas"
          className="shrink-0 rounded-lg p-2 text-[#A78D93] transition hover:bg-white/70 hover:text-[#A45F70]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            className="size-[18px]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"
            />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default memo(TodoItem);
