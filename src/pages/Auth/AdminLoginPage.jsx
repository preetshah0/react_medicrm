import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import adminLoginBg from "../../assets/images/auth/admin-login-bg.jpg";
import AdminLoginForm from "../../components/Auth/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex flex-col justify-between px-6 py-6 sm:px-10 sm:py-8"
      style={{ backgroundImage: `url(${adminLoginBg})` }}
    >
      {/* Top-left Brand Header & Top-right Slogan */}
      <header className="flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 select-none">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b5ed7] text-white shadow-sm">
            <Plus className="h-6 w-6 stroke-[2.5]" />
          </div>
          <div className="leading-tight">
            <div className="text-xl font-bold tracking-tight text-slate-900">
              Medi<span className="font-semibold text-[#0b5ed7]">CRM</span>
            </div>
            <div className="text-[11px] font-medium text-slate-600">
              Patient Care. Simplified.
            </div>
          </div>
        </Link>

        <div className="hidden sm:flex items-center gap-3 text-sm font-medium text-[#0a2540]">
          <span>Craft your signature care.</span>
          <span className="h-[1.5px] w-10 bg-[#0b4da2]/70" aria-hidden="true" />
        </div>
      </header>

      {/* Centered Frosted Glass Login Card */}
      <main className="flex flex-1 items-center justify-center py-6">
        <AdminLoginForm />
      </main>

      <div className="h-4" />
    </div>
  );
}
