import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import PageLoader from "../components/shared/PageLoader";
import { lazyWithDelay } from "../utils/lazy-with-delay";

const OrgLoginPage = lazyWithDelay(() => import("../pages/Auth/OrgLoginPage"));
const OrgDashboardPage = lazyWithDelay(() => import("../pages/Dashboard/OrgDashboardPage"));
const NotFoundPage = lazyWithDelay(() => import("../pages/NotFound/NotFoundPage"));

function withPageFallback(page, bgClass = "bg-[#f6f8fc]") {
  return <Suspense fallback={<PageLoader bgClass={bgClass} />}>{page}</Suspense>;
}

export default function OrgRoutes() {
  return (
    <Routes>
      <Route path="login" element={withPageFallback(<OrgLoginPage />, "bg-white")} />
      <Route path="dashboard" element={withPageFallback(<OrgDashboardPage />)} />
      <Route path="*" element={withPageFallback(<NotFoundPage />)} />
    </Routes>
  );
}
