"use client";

import { motion } from "framer-motion";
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
            strapImage="/lanyard/lanyard.png"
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

        {/* Education sub-section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 md:mt-28"
        >
          <p className="text-sm font-mono uppercase tracking-[0.2em] text-white/40 mb-6">
            Education
          </p>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-3xl p-6 md:p-8 border border-white/10 bg-white/[0.02] backdrop-blur-xl">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-2">
                University of Prince Edward Island
              </h3>
              <p className="text-gray-300 font-medium text-lg leading-relaxed">
                BSc &mdash; Computer Science &amp; Mathematics
              </p>
              <p className="text-white/50 text-sm font-light mt-2">
                Charlottetown, PE, Canada
              </p>
            </div>
            <div className="flex items-center gap-2 self-start md:self-center px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold tracking-wide uppercase">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Current
            </div>
          </div>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
