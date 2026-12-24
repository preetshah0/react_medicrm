import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import adminLoginBg from "../assets/images/auth/admin-login-bg.jpg";
import PageLoader from "../components/shared/PageLoader";
import { lazyWithDelay } from "../utils/lazy-with-delay";

const AdminLoginPage = lazyWithDelay(() => import("../pages/Auth/AdminLoginPage"));
const AdminDashboardPage = lazyWithDelay(() => import("../pages/Dashboard/AdminDashboardPage"));
const NotFoundPage = lazyWithDelay(() => import("../pages/NotFound/NotFoundPage"));

function withPageFallback(page, { backgroundImage = null, bgClass = "bg-[#f5f5f3]" } = {}) {
  return (
    <Suspense fallback={<PageLoader backgroundImage={backgroundImage} bgClass={bgClass} />}>
      {page}
    </Suspense>
  );
}

export default function AdminRoutes() {
  return (
    <Routes>
      <Route
        path="auth/login"
        element={withPageFallback(<AdminLoginPage />, { backgroundImage: adminLoginBg })}
      />
      <Route path="dashboard" element={withPageFallback(<AdminDashboardPage />)} />
      <Route path="*" element={withPageFallback(<NotFoundPage />)} />
    </Routes>
  );
}
