import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar/Navbar";

function RouteFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[40vh] items-center justify-center text-sm text-slate-400"
    >
      Loading...
    </div>
  );
}

export const PageLayout = () => {
  return (
    <>
      <Navbar />
      <div className="pt-24">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </div>
    </>
  );
};
