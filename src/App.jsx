import { Routes, Route } from "react-router-dom";
import OrgSchema from "./components/SEO/OrgSchema";
import Loader from "./components/Loader/Loader";
import useReveal from "./lib/useReveal";
import Navbar from "./components/Navbar/Navbar";
import FullTime from './pages/FullTime';
import PartTime from './pages/PartTime';
import Internship from "./pages/Internship";
import Footer from "./components/Footer/Footer";
import InfoButton from "./components/InfoButton/InfoButton";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import VisionValues from "./pages/about/VisionValues";
import ThrustAreas from "./pages/about/ThrustAreas";
import Team from "./pages/about/Team";
import Contribute from "./pages/Contribute";
import Publications from "./pages/Publications";
import Donate from "./pages/Donate";
import Projects from "./pages/Projects";
import Media from "./pages/Media";
import NewsletterConfirmed from "./pages/NewsletterConfirmed";
import NotFound from "./pages/NotFound";
import AdminLogin from "./admin/AdminLogin";
import AdminUpdatePassword from "./admin/AdminUpdatePassword";
import AdminGuard from "./admin/AdminGuard";
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import AdminPublications from "./admin/pages/AdminPublications";
import AdminOpenings from "./admin/pages/AdminOpenings";
import AdminApplications from "./admin/pages/AdminApplications";
import AdminPayments from "./admin/pages/AdminPayments";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import RefundPolicy from "./pages/RefundPolicy";
import AdminContent from "./admin/pages/AdminContent";
import AdminProjects from "./admin/pages/AdminProjects";
import AdminMedia from "./admin/pages/AdminMedia";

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
      <Routes>
        <Route path="/privacy-policy" element={<PublicLayout><PrivacyPolicy /></PublicLayout>} />
          <Route path="/terms-and-conditions" element={<PublicLayout><TermsAndConditions /></PublicLayout>} />
          <Route path="/refund-policy" element={<PublicLayout><RefundPolicy /></PublicLayout>} />
        {/* Public site */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/about/vision" element={<PublicLayout><VisionValues /></PublicLayout>} />
        <Route path="/about/thrust-areas" element={<PublicLayout><ThrustAreas /></PublicLayout>} />
        <Route path="/about/team" element={<PublicLayout><Team /></PublicLayout>} />
        <Route path="/contribute" element={<PublicLayout><Contribute /></PublicLayout>} />
        <Route path="/contribute/full-time" element={<PublicLayout><FullTime /></PublicLayout>} />
        <Route path="/contribute/part-time" element={<PublicLayout><PartTime /></PublicLayout>} />
        <Route path="/contribute/internships" element={<PublicLayout><Internship /></PublicLayout>} />
        <Route path="/publications" element={<PublicLayout><Publications /></PublicLayout>} />
        <Route path="/media" element={<PublicLayout><Media /></PublicLayout>} />
        <Route path="/newsletter-confirmed" element={<PublicLayout><NewsletterConfirmed /></PublicLayout>} />
        <Route path="/donate" element={<PublicLayout><Donate /></PublicLayout>} />
        <Route path="/projects" element={<PublicLayout><Projects /></PublicLayout>} />

        {/* Admin — no public nav/footer */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/update-password" element={<AdminUpdatePassword />} />
        <Route
          path="/admin"
          element={
            <AdminGuard>
              <AdminLayout />
            </AdminGuard>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="publications" element={<AdminPublications />} />
          <Route path="openings" element={<AdminOpenings />} />
          <Route path="applications" element={<AdminApplications />} />
          <Route path="payments" element={<AdminPayments />} />
          
          <Route path="content" element={<AdminContent />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="media" element={<AdminMedia />} />
        </Route>
        
        <Route path="*" element={<PublicLayout> <NotFound /> </PublicLayout>} />
      </Routes>
    </>
  );
}
