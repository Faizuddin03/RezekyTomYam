import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import MenuSlider from "../components/MenuSlider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Menu = ({ items }) => {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        if (!sliderRef.current) return;
        const sliderViewport = sliderRef.current.parentElement;
        if (!sliderViewport) return;

        const getScrollAmount = () =>
          Math.max(0, sliderRef.current.scrollWidth - sliderViewport.clientWidth);

        if (getScrollAmount() > 0) {
          gsap.to(sliderRef.current, {
            x: () => -getScrollAmount(),
            ease: "power1.inOut",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: () => `+=${getScrollAmount() + 600}`,
              scrub: true,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        }

      });

      mm.add("(max-width: 1023px)", () => {
        if (sliderRef.current) {
          gsap.set(sliderRef.current, { x: 0 });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section id="menu" ref={sectionRef} className="py-32 px-6 overflow-hidden">
      <div className=" max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 border-b-2 border-primary pb-4">
          <h3 className="font-display text-5xl uppercase">
            <span className="first-text-split inline-block">Pilihan</span>{" "}
            <span className="flavor-text-scroll inline-block">Menu</span>
            <span className="second-text-split inline-block">.</span>
          </h3>
          <span className="font-mono text-xs mb-2 uppercase tracking-tighter">Menu (01)</span>
        </div>
        <MenuSlider items={items} sliderRef={sliderRef} />
      </div>
    </section>
  );
};

export default Menu
