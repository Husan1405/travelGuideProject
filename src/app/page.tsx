import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { Horizon } from "@/components/Horizon";
import { Storytelling } from "@/components/Storytelling";
import { RouteArchitect } from "@/components/RouteArchitect";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative">
      <Preloader />
      <Hero />
      <Horizon />
      <Storytelling />
      <RouteArchitect />
      <Footer />
    </main>
  );
}
