import heroBowl from '../assets/hero-bowl.png';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const Hero = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const split = SplitText.create(".hero-title", { type: "chars" });
      const textSplit = SplitText.create(".hero-text", { type: "words" });

      gsap.from(split.chars, {
        yPercent: 100,
        autoAlpha: 0,
        stagger: 0.02,
        duration: 0.8,
        ease: "power3.out",
      });
      
      gsap.from(textSplit.words, {
        yPercent: 100,
        autoAlpha: 0,
        stagger: 0.02,
        duration: 0.8,
        ease: "power3.out",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=120%",
          scrub: 1,
        },
      });

      tl.to(".hero-title", { scale: 1.2, autoAlpha: 0.18 }, 0)
        .to(".hero-copy", { yPercent: -18, autoAlpha: 0.25 }, 0)
        .to(".hero-image", { yPercent: -10, scale: 1.08, rotate: -3 }, 0);

      return () => {
        split.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <h1 className="hero-title font-display leading-none uppercase select-none tracking-widest" style={{ fontSize: '25vw', color: 'color-mix(in oklab, var(--color-primary) 6%, transparent)' }}>
          REZEKY
        </h1>
      </div>
      <div className="relative z-10 w-full max-w-6xl px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="hero-copy md:col-span-5 ">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-4">Rezeky Tom Yam</p>
          <h2 className="hero-text font-display text-7xl md:text-9xl leading-[0.9] uppercase mb-6">
            <span className="text-primary">Rasa Pedas</span> Dalam Semangkuk
          </h2>
          <p className="text-lg text-muted-foreground max-w-[35ch] leading-relaxed">
            Rempah asli, cili tumbuk segar, dan kuah legenda yang memikat pencinta makanan jalanan.
          </p>
          <div className="mt-10 flex gap-4">
            <div className="flex flex-col">
              <span className="font-mono text-[10px] uppercase text-primary mb-1">Istimewa</span>
              <span className="font-bold text-sm">Makanan Laut Jumbo Istimewa</span>
            </div>
            <div className="h-10 w-px bg-border" />
            <div className="flex flex-col">
              <span className="font-mono text-[10px] uppercase text-primary mb-1">Tahap Pedas</span>
              <span className="font-bold text-sm text-accent">Pedas / Sangat Pedas</span>
            </div>
          </div>
        </div>
        <div className="hero-image md:col-span-7 " style={{ animationDelay: '200ms' }}>
          <img src={heroBowl} alt="Semangkuk tom yam istimewa Rezeky" width={1200} height={1200} />
        </div>
      </div>
    </section>
  );
};

export default Hero
