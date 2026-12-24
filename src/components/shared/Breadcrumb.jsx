import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({ items = [] }) {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1">
            {idx > 0 && <ChevronRight className="h-3 w-3 text-slate-300" />}
            {item.href && !isLast ? (
              <Link to={item.href} className="hover:text-slate-600 transition">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-slate-600" : ""}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

