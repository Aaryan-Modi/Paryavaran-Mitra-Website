import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ImpactNumbers from "./components/ImpactNumbers";
import Timeline from "./components/Timeline";
import Work from "./components/Work";
import WhyNow from "./components/WhyNow";
import Footer from "./components/Footer";
import InfoButton from "./components/InfoButton";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ImpactNumbers />
      <Timeline />
      <Work />
      <WhyNow />
      <Footer />
      <InfoButton />
    </>
  );
}
