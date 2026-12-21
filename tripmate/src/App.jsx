import PlanningErrorBoundary from "./components/common/PlanningErrorBoundary";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import { SavedProvider } from "./components/common/SavedProvider";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import LandingPage from "./pages/LandingPage";
import NotFoundPage from "./pages/NotFoundPage";
import { info } from "./data/info";
import InfoPage from "./pages/InfoPage";
import LoadingSkeleton from "./components/common/LoadingSkeleton";
import Planner from "./pages/Planner";
const routes = {
  "/my-trips": lazy(() => import("./pages/MyTrips")),
  "/create-group": lazy(() => import("./pages/CreateGroup")),
  "/groups/:listingId": lazy(() => import("./pages/GroupDiscoveryPage")),
  "/trips/:tripId": lazy(() => import("./pages/TripDetailsPage")),
  "/login": lazy(() => import("./pages/LoginPage")),
  "/register": lazy(() => import("./pages/RegisterPage")),
  "/saved": lazy(() => import("./pages/SavedTripsPage")),
  "/mates": lazy(() => import("./pages/GroupDiscoveryPage")),
};
function Content() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById("main").focus({ preventScroll: true });
  }, [pathname]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <Navbar key={pathname} />
      <main id="main" tabIndex={-1} className="min-h-[60vh] outline-none">
        <PlanningErrorBoundary key={pathname}>
          <Suspense fallback={<LoadingSkeleton />}>
            <Routes>
              <Route path="/plans/:id" element={<Planner />} />
              <Route path="/plans/:id/options" element={<Planner options />} />
              <Route path="/" element={<LandingPage />} />
              {Object.entries(routes).map(([path, Page]) => (
                <Route key={path} path={path} element={<Page />} />
              ))}
              {Object.keys(info).map((slug) => (
                <Route
                  key={slug}
                  path={"/" + slug}
                  element={<InfoPage slug={slug} />}
                />
              ))}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </PlanningErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <SavedProvider>
        <Content />
      </SavedProvider>
    </BrowserRouter>
  );
}
