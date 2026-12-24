import { Link } from "react-router-dom";

export default function TermsCheckbox({ checked, onChange }) {
  return (
    <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer select-none">
      <input
        type="checkbox"
        required
        checked={checked}
        onChange={onChange}
        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0b4da2] focus:ring-[#0b4da2]"
      />
      <span>
        I agree to the{" "}
        <Link to="/terms" className="font-medium text-[#0b4da2] hover:underline">
          Terms &amp; Conditions
        </Link>{" "}
        and{" "}
        <Link to="/privacy" className="font-medium text-[#0b4da2] hover:underline">
          Privacy Policy
        </Link>
        .
      </span>
    </label>
  );
}

