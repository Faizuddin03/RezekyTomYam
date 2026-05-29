import Navbar from './components/navbar';
import Intro from './components/Intro';
import Hero from './sections/Hero';
import Menu from './sections/Menu';
/* import Review from './sections/Review'; */
import Story from './sections/Story';
import Location from './sections/Location';
import Footer from './components/Footer';
import menuData from './data/menu';
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useState } from "react";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useGSAP(
    () => {
      if (isLoading) return;
      const smoother = ScrollSmoother.create({
        smooth: 2,
        effects: true,
      });
      return () => {
        smoother.kill();
      };
    },
    { dependencies: [isLoading] }
  );
  
  return (
    <main className="bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        {isLoading && <Intro onComplete={() => setIsLoading(false)} />}
        <Navbar />
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <Hero />
            <Menu items={menuData} />
            {/* <Review /> */}
            <Story />
            <Location />
            <Footer />
          </div>
        </div>
      </main>
  );
}
