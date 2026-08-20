import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const revealElements = gsap.utils.toArray<HTMLElement>(".about-reveal");

      revealElements.forEach((element) => {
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white px-6 py-24 text-black"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="flex flex-col items-center text-center">

          {/* Tag */}
          <div className="about-reveal flex items-center gap-3 text-sm uppercase tracking-[0.18em]">
            <span className="h-1.5 w-1.5 bg-black" />
            <span>About Us</span>
          </div>

          {/* Heading */}
          <h2 className="about-reveal mt-10 max-w-4xl text-[48px] font-medium leading-[1.1] tracking-[-0.04em] md:text-[56px]">
            A global consulting partner
            <br />
            dedicated to building{" "}
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sky-400 align-middle text-2xl">
              ◐
            </span>{" "}
            smarter
            <br />
            <span className="text-black/50">
              and{" "}
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-lime-300 align-middle text-2xl">
                💡
              </span>{" "}
              more adaptive
            </span>
          </h2>

        </div>

        {/* Cards */}
        <div className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* 120+ card */}
          <div className="about-reveal relative min-h-[305px] overflow-hidden rounded-[24px] bg-sky-500 p-5">

            <div className="relative z-10">
              <div className="text-2xl font-semibold text-white">
                IPRUM
              </div>
            </div>

            <div className="absolute inset-x-5 bottom-5 rounded-[16px] bg-white p-5">

              <div className="text-[72px] font-normal leading-none tracking-tight">
                120+
              </div>

              <p className="mt-4 max-w-sm text-[16px] leading-6">
                Collaborating with leading AI and cloud
                technology providers.
              </p>

            </div>
          </div>

          {/* 100% card */}
          <div className="about-reveal min-h-[305px] rounded-[24px] bg-[#f1f1f1] p-5">

            <p className="text-[16px]">
              Commitment to measurable
            </p>

            <div className="mt-5 text-[56px] leading-none">
              100%
            </div>

            <div className="mt-14 flex -space-x-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-10 w-10 rounded-full border-2 border-white bg-neutral-300"
                />
              ))}
            </div>

            <p className="mt-5 max-w-sm text-[15px] leading-6">
              “Their automation strategy completely reshaped
              how we work. It’s efficient, intelligent, and
              seamless.”
            </p>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">

            {/* 520k */}
            <div className="about-reveal min-h-[190px] rounded-[24px] bg-[#d6fd70] p-5">

              <p className="text-[16px]">
                Data Points
              </p>

              <div className="mt-5 text-[56px] leading-none">
                520k+
              </div>

              <p className="mt-8 max-w-sm text-[15px] leading-6">
                Analyzed monthly to power smarter business
                strategies.
              </p>

            </div>

            {/* 20+ */}
            <div className="about-reveal flex min-h-[100px] items-center justify-between rounded-[24px] bg-[#171717] px-5 text-white">

              <span className="text-[16px]">
                Continents
              </span>

              <span className="text-[48px] leading-none">
                20+
              </span>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;