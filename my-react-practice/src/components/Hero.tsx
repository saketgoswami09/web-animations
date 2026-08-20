import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import heroSky from "../assets/skybg.avif";

import HeroCards from "./HeroCards";
import Navbar from "./Navbar";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroContentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(".hero-scroll-text");

      elements.forEach((element) => {
        gsap.fromTo(
          element,
          {
            opacity: 0,
            y: 16,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: "power2.out",

            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, heroContentRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-white p-2.5">
      <section
        className="relative flex min-h-screen flex-col items-center overflow-hidden rounded-[28px] bg-cover bg-center text-center"
        style={{
          backgroundImage: `url(${heroSky})`,
        }}
      >
      <Navbar />

      <div
        ref={heroContentRef}
        className="relative z-10 flex flex-col items-center py-16 text-center"
      >
        <div className="mt-20">
          {/* Heading */}
          <h1 className="hero-scroll-text text-center text-[60px] font-medium leading-[1.12] tracking-tighter text-white">
            Building the future with
            <br />
            <span className="text-blue-200">
              AI and strategy
            </span>
          </h1>

          {/* Description */}
          <p className="hero-scroll-text mx-auto mt-6 max-w-115 text-[16px] leading-6 text-white">
            We help organizations unlock growth and efficiency through{" "}
            <br />
            data-driven consulting and intelligent automation.
          </p>

          {/* Buttons */}
          <div className="hero-scroll-text mt-6 flex justify-center gap-4">
            <button className="font-geist-mono rounded-full bg-slate-700/30 px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white">
              View Demo
            </button>

            <button className="flex items-center gap-3 rounded-full bg-[#d6fd70] py-1.5 pl-5 pr-1.5 text-xs font-medium uppercase tracking-[0.18em] text-black">
              <span>Get Started</span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white">
                ↗
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Card carousel */}
      <HeroCards />

      {/* Rating */}
      
    </section>
    </div>
  );
};

export default Hero;