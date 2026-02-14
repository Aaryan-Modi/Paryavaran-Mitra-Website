import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Publications from './pages/Publications';
import Contribute from './pages/Contribute';
import ScrollToTop from './components/ScrollToTop';
import DonateModal from './components/DonateModal';

function App() {
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  const openDonate = () => setIsDonateOpen(true);

  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Navbar openDonate={openDonate} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/contribute" element={<Contribute />} />
        </Routes>
        <Footer openDonate={openDonate} />
        <DonateModal isOpen={isDonateOpen} onClose={() => setIsDonateOpen(false)} />
      </div>
    </Router>
  );
}

export default App;
