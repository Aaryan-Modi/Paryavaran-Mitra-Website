import Hero from "../components/Hero/Hero";
import WhyNow from "../components/WhyNow/WhyNow";
import Timeline from "../components/Timeline/Timeline";
import ThrustAreasPreview from "../components/ThrustAreasPreview/ThrustAreasPreview";
import ImpactNumbers from "../components/ImpactNumbers/ImpactNumbers";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyNow />
      <Timeline />
      <ThrustAreasPreview />
      <ImpactNumbers />
    </main>
  );
}
