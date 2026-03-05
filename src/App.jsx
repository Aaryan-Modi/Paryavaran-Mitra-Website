import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import InfoButton from "./components/InfoButton";
import Home from "./pages/Home";
import About from "./pages/About";
import Contribute from "./pages/Contribute";
import Publications from "./pages/Publications";
import DonateModal from "./components/DonateModal";

export default function App() {
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  return (
    <>
      <Navbar onDonateClick={() => setIsDonateOpen(true)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contribute" element={<Contribute />} />
        <Route path="/publications" element={<Publications />} />
      </Routes>
      <Footer />
      <InfoButton />
      <DonateModal
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
      />
    </>
  );
}
