import { Headphones } from "lucide-react";

export default function ContactSupportButton({ onClick, label = "Need Support" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title="Need Support ?"
      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b4da2] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#093e85] transition cursor-pointer"
    >
      <Headphones className="h-3.5 w-3.5" />
      <span>{label}</span>
    </button>
  );
}
