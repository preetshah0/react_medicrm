const variantClasses = {
  default: "bg-[#0b4da2] text-white shadow-md hover:bg-[#093e85]",
  outline: "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
  ghost: "bg-transparent hover:bg-slate-100/60 text-slate-600",
  link: "text-[#0b4da2] underline-offset-4 hover:underline",
};

const sizeClasses = {
  default: "px-5 py-2.5 text-sm",
  sm: "px-3 py-1.5 text-xs",
  lg: "px-6 py-3 text-sm",
  icon: "p-1.5",
};

export default function Button({
  type = "button",
  variant = "default",
  size = "default",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-medium transition cursor-pointer disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant] || variantClasses.default} ${sizeClasses[size] || sizeClasses.default} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

