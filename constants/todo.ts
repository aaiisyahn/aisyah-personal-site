import type { PrioritasTodo } from "@/types/todo";

export const GAYA_PRIORITAS: Record<
  PrioritasTodo,
  {
    label: string;
    card: string;
    panel: string;
    badge: string;
  }
> = {
  rendah: {
    label: "Low",
    card: "bg-[#EDF6ED] border-[#D7EAD8]",
    panel: "bg-[#22C55E]",
    badge: "bg-[#DCFCE7] text-[#166534]",
  },
  sedang: {
    label: "Medium",
    card: "bg-[#FFF8E5] border-[#F3E8C5]",
    panel: "bg-[#EAB308]",
    badge: "bg-[#FEF3C7] text-[#854D0E]",
  },
  tinggi: {
    label: "High",
    card: "bg-[#FCEEEE] border-[#F2D8D8]",
    panel: "bg-[#EF4444]",
    badge: "bg-[#FEE2E2] text-[#991B1B]",
  },
};
