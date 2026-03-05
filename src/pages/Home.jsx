import Hero from "../components/Hero/Hero";
import ImpactNumbers from "../components/ImpactNumbers/ImpactNumbers";
import TimelineTrack from "../components/Timeline/TimelineTrack";
import Work from "../components/Work/Work";
import Projects from "../components/Projects/Projects";
import WhyNow from "../components/WhyNow/WhyNow";

export default function Home() {
  return (
    <main>
      <Hero />
      <ImpactNumbers />
      <WhyNow />
      <TimelineTrack />
      <Work />
      <Projects />
    </main>
  );
}
