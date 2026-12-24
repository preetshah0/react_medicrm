export default function Checkbox({ label, className = "", ...props }) {
  return (
    <label className="flex items-center gap-2 text-slate-600 cursor-pointer select-none">
      <input
        type="checkbox"
        className={`h-3.5 w-3.5 rounded border-slate-300 text-[#0b4da2] focus:ring-[#0b4da2] ${className}`}
        {...props}
      />
      {label && <span>{label}</span>}
    </label>
  );
}

