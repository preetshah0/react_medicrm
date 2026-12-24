import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import AdminRoutes from "./AdminRoutes";
import OrgRoutes from "./OrgRoutes";
import PageLoader from "../components/shared/PageLoader";

const WelcomePage = lazy(() => import("../pages/Welcome/WelcomePage"));
const NotFoundPage = lazy(() => import("../pages/NotFound/NotFoundPage"));

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Suspense fallback={<PageLoader />}>
            <WelcomePage />
          </Suspense>
        }
      />
      <Route path="/admin/*" element={<AdminRoutes />} />
      <Route path="/organization/*" element={<OrgRoutes />} />
      <Route
        path="*"
        element={
          <Suspense fallback={<PageLoader />}>
            <NotFoundPage />
          </Suspense>
        }
      />
    </Routes>
  );
}
