import { Link, useNavigate } from "react-router-dom";
import notFoundImg from "../../assets/images/not-found/not-found.png";

export default function NotFoundContent() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white px-4 py-12 text-center">
      <img
        src={notFoundImg}
        alt="404 - Page Not Found"
        draggable={false}
        className="w-full max-w-2xl object-contain select-none pointer-events-none"
      />

      <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-slate-900">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm sm:text-base text-slate-500">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might
        have been moved, deleted, or you may have mistyped the URL.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
        >
          Go Back
        </button>
        <Link
          to="/"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium !text-white shadow-sm hover:bg-blue-700 transition"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
