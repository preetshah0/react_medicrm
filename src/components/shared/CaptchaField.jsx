import { useState } from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";

function generateCaptchaCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let next = "";
  for (let i = 0; i < 6; i++) {
    next += chars[Math.floor(Math.random() * chars.length)];
  }
  return next;
}

export default function CaptchaField({ value, onChange }) {
  const [captchaCode, setCaptchaCode] = useState("7K4M9P");

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptchaCode());
    onChange("");
  };

  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex-1">
        <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
          <ShieldCheck className="h-4.5 w-4.5" />
        </span>
        <Input
          type="text"
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter Captcha"
          autoComplete="off"
          className="pl-10 pr-3"
        />
      </div>

      <div className="flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-100/90 px-3 py-2.5 select-none">
        <span className="font-mono text-sm font-bold tracking-widest text-[#0a2540] line-through decoration-[#0b4da2]/40">
          {captchaCode}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={refreshCaptcha}
          aria-label="Refresh captcha"
          className="text-slate-500 hover:text-[#0b4da2] hover:bg-transparent p-0.5"
        >
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

