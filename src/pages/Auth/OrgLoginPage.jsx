import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import DnaScene from "../../components/animation/DnaScene";
import OrgLoginForm from "../../components/Auth/OrgLoginForm";

export default function OrgLoginPage() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col lg:flex-row">
      {/* Left Side: 3D DNA Animation */}
      <div className="relative hidden lg:flex lg:w-1/2 flex-col justify-between overflow-hidden rounded-3xl m-4 bg-gradient-to-br from-[#38bdf8] via-[#4f46e5] to-[#c084fc]">
        <div className="absolute inset-0">
          <DnaScene />
        </div>

        <div className="relative z-10 p-8">
          <Link to="/" className="inline-flex items-center gap-2.5 !text-white select-none">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Plus className="h-5 w-5 stroke-[2.5]" />
            </div>
            <span className="text-lg font-bold tracking-tight">MediCRM</span>
          </Link>
        </div>

        <div className="relative z-10 p-8 bg-gradient-to-t from-[#1e1b4b]/75 via-[#312e81]/25 to-transparent">
          <p className="text-xs font-medium uppercase tracking-wider text-sky-200">
            You can easily
          </p>
          <h2 className="mt-2 text-2xl font-semibold leading-snug text-white">
            Get access to your clinic hub for clarity and patient care
          </h2>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-12">
        <OrgLoginForm />
      </div>
    </div>
  );
}
