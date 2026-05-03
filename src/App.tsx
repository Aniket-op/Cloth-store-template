import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { lazy, Suspense } from "react";

// ── Eagerly loaded (critical path) ───────────────────────────────────────────
import Index from "./pages/Index.tsx";
import Login from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import NotFound from "./pages/NotFound.tsx";
import AdminLogin from "./pages/AdminLogin.tsx";
import Admin from "./pages/Admin.tsx";

// ── Lazily loaded (non-critical) ──────────────────────────────────────────────
const AboutUs      = lazy(() => import("./pages/AboutUs.tsx"));
const AboutCategory = lazy(() => import("./pages/AboutCategory.tsx"));
const OurServices  = lazy(() => import("./pages/OurServices.tsx"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.tsx"));
const TermsOfUse   = lazy(() => import("./pages/TermsOfUse.tsx"));
const Contact      = lazy(() => import("./pages/Contact.tsx"));
const FAQ          = lazy(() => import("./pages/FAQ.tsx"));
const MapPage      = lazy(() => import("./pages/MapPage.tsx"));
const CategoryPage = lazy(() => import("./pages/CategoryPage.tsx"));
const ExplorePage  = lazy(() => import("./pages/ExplorePage.tsx"));
const Profile      = lazy(() => import("./pages/Profile.tsx"));

// ── Loading fallback ──────────────────────────────────────────────────────────
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <div className="w-8 h-8 rounded-full border-2 border-[hsl(38,60%,50%)] border-t-transparent animate-spin" />
      <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">
        Loading…
      </p>
    </div>
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* ── Core ── */}
              <Route path="/" element={<Index />} />

              {/* ── About & Info ── */}
              <Route path="/about" element={<AboutUs />} />
              <Route path="/about/category/:section" element={<AboutCategory />} />
              <Route path="/services" element={<OurServices />} />

              {/* ── Legal ── */}
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfUse />} />
              <Route path="/faq" element={<FAQ />} />

              {/* ── Contact ── */}
              <Route path="/contact" element={<Contact />} />
              <Route path="/map" element={<MapPage />} />

              {/* ── Products ── */}
              <Route path="/category/:gender" element={<CategoryPage />} />
              <Route path="/category/:gender/:subcategory" element={<CategoryPage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/explore/:gender" element={<ExplorePage />} />

              {/* ── Auth ── */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />

              {/* ── Admin ── */}
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin" element={<Admin />} />

              {/* ── 404 ── */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
