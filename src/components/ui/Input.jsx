export default function Input({ className = "", ...props }) {
  return (
    <input
      className={`w-full rounded-xl border border-slate-200/90 bg-white/85 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0b4da2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b4da2]/20 transition ${className}`}
      {...props}
    />
  );
}

