"use client";

import { motion } from "framer-motion";
import ScrollRevealText from "./ScrollRevealText";

export default function AboutMe() {
  const p1 = "Hey, I'm Shlok double majoring in math + cs because apparently I enjoy suffering. (I don't, I actually love it, which might be worse.)";
  const p4 = "my two current obsessions: machine learning and web development. basically i want to understand how the smart stuff works and make it look good doing it.";

  return (
    <section id="about" className="bg-[#121212] py-32 px-6 md:px-20 overflow-hidden flex justify-center items-center font-sans relative z-20">
      <div className="max-w-4xl lg:max-w-5xl w-full text-left">
        <ScrollRevealText
          containerClassName="mb-14"
          textClassName="text-3xl md:text-6xl font-bold tracking-tight text-white leading-tight"
          wordAnimationEnd="bottom 50%"
        >
          {p1}
        </ScrollRevealText>


        <ScrollRevealText
          containerClassName=""
          textClassName="text-xl md:text-4xl font-medium tracking-tight text-gray-400 leading-tight"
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
    </section>
  );
}
