//src/app/page.tsx
import EventSection from "@/components/EventSection";
import Habit from "@/components/Habit";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Problems from "@/components/Problems";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Problems />
      <HowItWorks />
      <Habit />
      <EventSection />
    </main>
  );
}
