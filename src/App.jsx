import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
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

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/vision" element={<VisionValues />} />
        <Route path="/about/thrust-areas" element={<ThrustAreas />} />
        <Route path="/about/team" element={<Team />} />
        <Route path="/contribute" element={<Contribute />} />
        <Route path="/contribute/full-time" element={<FullTime />} />
        <Route path="/contribute/part-time" element={<PartTime />} />
        <Route path="/contribute/internships" element={<Internship />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/donate" element={<Donate />} />
      </Routes>
      <Footer />
      <InfoButton />
    </>
  );
}
