"use client";

import ScrollRevealText from "./ScrollRevealText";
import Lanyard from "./Lanyard";

export default function AboutMe() {
  const p1 = "Hey, I'm Shlok double majoring in math + cs because apparently I enjoy suffering. (I don't, I actually love it, which might be worse.)";
  const p4 = "my two current obsessions: machine learning and web development. basically i want to understand how the smart stuff works and make it look good doing it.";

  return (
    <section id="about" className="bg-site fade-top font-sans relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Lanyard: left half of the screen, stays in view while the text scrolls */}
        <div className="h-[520px] md:h-screen md:sticky md:top-0">
          <Lanyard
            frontImage="/lanyard/card-front.webp"
            backImage="/lanyard/card-back.webp"
          />
        </div>

      <div className="w-full text-left py-16 md:py-32 px-6 md:pl-12 md:pr-16 lg:pl-20 overflow-hidden">
        <ScrollRevealText
          containerClassName="mb-14"
          textClassName="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight"
          wordAnimationEnd="bottom 50%"
        >
          {p1}
        </ScrollRevealText>


        <ScrollRevealText
          containerClassName=""
          textClassName="text-xl md:text-3xl font-medium tracking-tight text-gray-400 leading-tight"
          wordAnimationEnd="bottom 45%"
        >
          {p4}
        </ScrollRevealText>

      </div>
      </div>
    </section>
  );
}
