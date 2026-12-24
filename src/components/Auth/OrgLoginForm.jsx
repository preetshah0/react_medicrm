import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Checkbox from "../ui/Checkbox";
import CaptchaField from "../shared/CaptchaField";
import { orgPath } from "../../config/routes";

export default function OrgLoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(orgPath("/dashboard"));
  };

  return (
    <div className="w-full max-w-lg rounded-3xl border border-slate-200/80 bg-slate-50/90 p-8 sm:p-10 shadow-sm">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex items-center justify-center">
          <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none">
            <path
              d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
              fill="#0b4da2"
            />
            <path
              d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"
              stroke="white"
              strokeWidth="1.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="text-4xl font-bold tracking-normal text-[#0a2540] font-serif-display">
          Log In
        </h1>
        <p className="mt-1.5 text-sm text-slate-500 font-sans-ui">
          Divine growth with permanent cure and effortless teamwork all in MediCRM.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Your email
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
              <Mail className="h-4.5 w-4.5" />
            </span>
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@clinic.com"
              autoComplete="email"
              className="pl-10 pr-4"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Password
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
              <Lock className="h-4.5 w-4.5" />
            </span>
            <Input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className="pl-10 pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-2 text-slate-400 hover:text-slate-600 hover:bg-transparent"
            >
              {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
            </Button>
          </div>
        </div>

        <CaptchaField value={captcha} onChange={setCaptcha} />

        <div className="flex items-center justify-between text-xs sm:text-sm">
          <Checkbox
            label="Remember Me"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <Link
            to={orgPath("/forgot-password")}
            className="font-medium text-[#0b4da2] hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <Button
          type="submit"
          size="lg"
          className="mt-2 w-full rounded-full font-semibold active:scale-[0.99]"
        >
          Log In
          <ArrowRight className="h-4 w-5 stroke-[2.25]" />
        </Button>
      </form>
    </div>
  );
}

