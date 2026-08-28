import Benefits from "./components/Benefits";
import BrandWatermark from "./components/BrandWatermark";
import ContactFooter from "./components/ContactFooter";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Nutrition from "./components/Nutrition";
import Programs from "./components/Programs";
import Schedule from "./components/Schedule";
import SmoothScroll from "./components/SmoothScroll";
import Testimonials from "./components/Testimonials";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#3E0703] font-['Outfit'] text-[#FFF0C4]">
      <SmoothScroll />

      <BrandWatermark />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Programs />
        <Schedule />
        <Nutrition />
        <Benefits />
        <Testimonials />
        <ContactFooter />
      </main>
    </div>
  );
}

export default App;
