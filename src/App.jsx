import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import OrgSchema from "./components/SEO/OrgSchema";
import Loader from "./components/Loader/Loader";
import useReveal from "./lib/useReveal";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import InfoButton from "./components/InfoButton/InfoButton";
import ScrollToTop from "./components/ScrollToTop";

// ── Eagerly loaded (critical path — always needed) ──────────────
import AdminGuard from "./admin/AdminGuard";
import AdminLayout from "./admin/AdminLayout";

// ── Lazily loaded public pages ───────────────────────────────────
const Home               = lazy(() => import("./pages/Home"));
const About              = lazy(() => import("./pages/About"));
const VisionValues       = lazy(() => import("./pages/about/VisionValues"));
const ThrustAreas        = lazy(() => import("./pages/about/ThrustAreas"));
const Team               = lazy(() => import("./pages/about/Team"));
const Contribute         = lazy(() => import("./pages/Contribute"));
const FullTime           = lazy(() => import("./pages/FullTime"));
const PartTime           = lazy(() => import("./pages/PartTime"));
const Internship         = lazy(() => import("./pages/Internship"));
const Publications       = lazy(() => import("./pages/Publications"));
const Media              = lazy(() => import("./pages/Media"));
const News               = lazy(() => import("./pages/News"));
const NewsletterConfirmed = lazy(() => import("./pages/NewsletterConfirmed"));
const Donate             = lazy(() => import("./pages/Donate"));
const Projects           = lazy(() => import("./pages/Projects"));
const PrivacyPolicy      = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const RefundPolicy       = lazy(() => import("./pages/RefundPolicy"));
const NotFound           = lazy(() => import("./pages/NotFound"));

// ── Lazily loaded admin pages ─────────────────────────────────────
const AdminLogin          = lazy(() => import("./admin/AdminLogin"));
const AdminUpdatePassword = lazy(() => import("./admin/AdminUpdatePassword"));
const AdminDashboard      = lazy(() => import("./admin/AdminDashboard"));
const AdminPublications   = lazy(() => import("./admin/pages/AdminPublications"));
const AdminOpenings       = lazy(() => import("./admin/pages/AdminOpenings"));
const AdminApplications   = lazy(() => import("./admin/pages/AdminApplications"));
const AdminPayments       = lazy(() => import("./admin/pages/AdminPayments"));
const AdminContent        = lazy(() => import("./admin/pages/AdminContent"));
const AdminProjects       = lazy(() => import("./admin/pages/AdminProjects"));
const AdminMedia          = lazy(() => import("./admin/pages/AdminMedia"));
const AdminNews           = lazy(() => import("./admin/pages/AdminNews"));

// ── Page-level fallback while lazy chunk is fetching ────────────
function PageFallback() {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      aria-busy="true"
      aria-label="Loading page…"
    />
  );
}

function PublicLayout({ children }) {
  useReveal();
  return (
    <>
      <Loader />
      <Navbar />
      <div className="page-transition">{children}</div>
      <Footer />
      <InfoButton />
    </>
  );
}

export default function App() {
  return (
    <>
      <OrgSchema />
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          {/* ── Legal ── */}
          <Route path="/privacy-policy"      element={<PublicLayout><PrivacyPolicy /></PublicLayout>} />
          <Route path="/terms-and-conditions" element={<PublicLayout><TermsAndConditions /></PublicLayout>} />
          <Route path="/refund-policy"       element={<PublicLayout><RefundPolicy /></PublicLayout>} />

          {/* ── Public site ── */}
          <Route path="/"                        element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/about"                   element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/about/vision"            element={<PublicLayout><VisionValues /></PublicLayout>} />
          <Route path="/about/thrust-areas"      element={<PublicLayout><ThrustAreas /></PublicLayout>} />
          <Route path="/about/team"              element={<PublicLayout><Team /></PublicLayout>} />
          <Route path="/contribute"              element={<PublicLayout><Contribute /></PublicLayout>} />
          <Route path="/contribute/full-time"    element={<PublicLayout><FullTime /></PublicLayout>} />
          <Route path="/contribute/part-time"    element={<PublicLayout><PartTime /></PublicLayout>} />
          <Route path="/contribute/internships"  element={<PublicLayout><Internship /></PublicLayout>} />
          <Route path="/publications"            element={<PublicLayout><Publications /></PublicLayout>} />
          <Route path="/media"                   element={<PublicLayout><Media /></PublicLayout>} />
          <Route path="/news"                    element={<PublicLayout><News /></PublicLayout>} />
          <Route path="/newsletter-confirmed"    element={<PublicLayout><NewsletterConfirmed /></PublicLayout>} />
          <Route path="/donate"                  element={<PublicLayout><Donate /></PublicLayout>} />
          <Route path="/projects"               element={<PublicLayout><Projects /></PublicLayout>} />

          {/* ── Admin — no public nav/footer ── */}
          <Route path="/admin/login"            element={<AdminLogin />} />
          <Route path="/admin/update-password"  element={<AdminUpdatePassword />} />
          <Route
            path="/admin"
            element={
              <AdminGuard>
                <AdminLayout />
              </AdminGuard>
            }
          >
            <Route index                         element={<AdminDashboard />} />
            <Route path="publications"           element={<AdminPublications />} />
            <Route path="openings"               element={<AdminOpenings />} />
            <Route path="applications"           element={<AdminApplications />} />
            <Route path="payments"               element={<AdminPayments />} />
            <Route path="content"                element={<AdminContent />} />
            <Route path="projects"               element={<AdminProjects />} />
            <Route path="media"                  element={<AdminMedia />} />
            <Route path="news"                   element={<AdminNews />} />
          </Route>

          {/* ── 404 catch-all ── */}
          <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
        </Routes>
      </Suspense>
    </>
  );
}
