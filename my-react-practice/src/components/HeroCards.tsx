import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import card1 from "../assets/card-1.avif";
import card2 from "../assets/card-2.avif";
import card3 from "../assets/card-3.avif";
import card4 from "../assets/card-4.avif";
import card5 from "../assets/card-5.avif";
import card6 from "../assets/card-6.avif";
import card7 from "../assets/card-7.avif";
import card8 from "../assets/card-8.avif";

const positions = [
  "",
  "is-first",
  "is-second",
  "is-third",
  "is-fourth",
  "is-fifth",
  "is-six",
  "is-seven",
];

const groups = [
  {
    name: "first",
    cards: [card1, card3, card6, card1, card3, card6, card1, card3],
  },
  {
    name: "second",
    cards: [card1, card4, card3, card1, card4, card7, card1, card4],
  },
  {
    name: "third",
    cards: [card8, card2, card5, card8, card2, card5, card8, card2],
  },
];

const HeroCards = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
  const root = rootRef.current;
  if (!root) return;

  const ctx = gsap.context(() => {
    const wrap = root.querySelector<HTMLElement>(".hero-3d-wrap");
    const wheelGroups = gsap.utils.toArray<HTMLElement>(".hero-3d-group");

    if (!wrap) return;

    // Entrance
    gsap.fromTo(
      wrap,
      {
        y: 80,
        scale: 0.92,
      },
      {
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: "power3.out",
      }
    );

    // Continuous wheel rotation
    wheelGroups.forEach((group) => {
      gsap.to(group, {
        rotationZ: "-=360",
        duration: 40,
        repeat: -1,
        ease: "none",
      });
    });
  }, rootRef);

  return () => ctx.revert();
}, []);

  return (
    <div ref={rootRef} className="hero-3d">
      <div className="hero-3d-wrap">
        {groups.map((group) => (
          <div key={group.name} className={`hero-3d-group ${group.name}`}>
            {group.cards.map((image, index) => (
              <div
                key={`${group.name}-${index}`}
                className={`hero-img3d ${positions[index]}`}
              >
                <img src={image} alt="" className="hero-image3d" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="text-white">
        <p className="text-sm">
          Rated 4.9/5 by 4,900+ clients
        </p>

        <div className="mt-2 text-yellow-300">
          ★ ★ ★ ★ ★
        </div>
      </div>
    </div>
  );
};

export default HeroCards;
