import { lazy, useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import "./App.css";
import { Top } from "./components/BackToTop/Top";
import { FloatingSkillBubbles } from "./components/FloatingSkillBubbles";
import { Footer } from "./components/Footer/Footer";
import { PageLayout } from "./lib/pageLayout";
import { Hero } from "./pages/hero/Hero";
import { PROFILE } from "./data/profile";

// Code-split secondary routes so the initial landing bundle stays lean
const About = lazy(() => import("./pages/about/About"));
const Contributions = lazy(() => import("./pages/contributions/Contributions"));
const Experience = lazy(() => import("./pages/experience/Experience"));
const Skills = lazy(() => import("./pages/skills/Skills"));
const Certifications = lazy(
  () => import("./pages/certifications/Certifications")
);
const Contact = lazy(() => import("./pages/contact/Contact"));
const NotFound = lazy(() => import("./pages/notFound/NotFound"));

const ROUTE_TITLES: Readonly<Record<string, string>> = {
  "/": `${PROFILE.shortName} | ${PROFILE.headline}`,
  "/about": `About | ${PROFILE.shortName}`,
  "/contributions": `Open Source & Contributions | ${PROFILE.shortName}`,
  "/experience": `Experience | ${PROFILE.shortName}`,
  "/skills": `Skills | ${PROFILE.shortName}`,
  "/certifications": `Certifications | ${PROFILE.shortName}`,
  "/contact": `Contact | ${PROFILE.shortName}`,
};

export function AppContent() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      ROUTE_TITLES[location.pathname] ?? `Page Not Found | ${PROFILE.shortName}`;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <FloatingSkillBubbles />
      <main className="mx-auto w-11/12 max-w-6xl flex-1 pt-3 md:w-10/12">
        <Routes>
          <Route element={<PageLayout />}>
            <Route path="/" element={<Hero />} />
            <Route path="/about" element={<About />} />
            <Route path="/contributions" element={<Contributions />} />
            <Route
              path="/projects"
              element={<Navigate to="/contributions" replace />}
            />
            <Route path="/experience" element={<Experience />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>

        <Top />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
