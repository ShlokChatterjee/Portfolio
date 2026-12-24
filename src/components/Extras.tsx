"use client";

import { motion, Variants } from "framer-motion";
import { MessagesSquare, Clapperboard, HeartHandshake, BookOpen } from "lucide-react";

export default function Extras() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardLeftVariants: Variants = {
    hidden: { opacity: 0, x: -40, y: 20 },
    show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  const cardRightVariants: Variants = {
    hidden: { opacity: 0, x: 40, y: 20 },
    show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section id="leadership" className="relative w-full bg-[#121212] py-24 md:py-32 px-6 flex justify-center z-30">

      {/* Easter Egg Keyframes inside a style tag */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes scan-sweep {
          0% { transform: translateX(-100%); opacity: 1; }
          100% { transform: translateX(200%); opacity: 0; }
        }
        .group:hover .animate-scan-sweep {
          animation: scan-sweep 0.6s linear;
        }
      `}} />

      <div className="max-w-5xl mx-auto w-full">

        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-16 md:mb-24 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 tracking-tight mb-4">
            Leadership &amp; Experience
          </h2>
          <div className="w-[60px] h-[2px] bg-white/20 mb-6 rounded-full" />
          <p className="text-white/60 text-lg md:text-xl italic font-light">
            Leading teams, building community.
          </p>
        </motion.div>

        {/* Featured card + 2-column grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {/* Card 1: SMCS Society VP Events (featured, full width) */}
          <motion.div variants={cardLeftVariants} className="md:col-span-2 group relative flex flex-col rounded-2xl p-8 bg-white/[0.04] backdrop-blur-[12px] border border-white/[0.08] transition-all duration-500 overflow-hidden hover:scale-[1.02] hover:border-[#A78BFA]/40 hover:shadow-[0_0_24px_rgba(167,139,250,0.2)]">
            <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#A78BFA]" />
            <div className="mb-6 text-[#A78BFA]">
              <HeartHandshake size={48} className="transition-transform duration-500 group-hover:rotate-6" />
            </div>
            <h3 className="text-2xl font-semibold text-white tracking-tight mb-1">
              VP Events &mdash; SMCS Society
            </h3>
            <p className="text-white/40 text-sm font-mono mb-4">
              School of Mathematics and Computational Science Society
            </p>
            <p className="text-white/60 font-light leading-relaxed">
              Lead the planning and execution of society events &mdash; coordinating volunteers, logistics, and programming to build academic community on campus.
            </p>
            <div className="flex flex-wrap gap-2 mt-6">
              {[
                { name: "Fireside Panel" },
                { name: "PEI Tech Week Hackathon" },
                { name: "HackwithSMCSS", upcoming: true },
              ].map((event) => (
                <span
                  key={event.name}
                  className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-white/70"
                >
                  {event.name}
                  {event.upcoming && (
                    <span className="text-[#A78BFA] uppercase tracking-wide">Upcoming</span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Tutor */}
          <motion.div variants={cardLeftVariants} className="group relative flex flex-col rounded-2xl p-8 bg-white/[0.04] backdrop-blur-[12px] border border-white/[0.08] transition-all duration-500 overflow-hidden hover:scale-[1.02] hover:border-[#34D399]/40 hover:shadow-[0_0_24px_rgba(52,211,153,0.2)]">
            <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#34D399]" />
            <div className="mb-6 text-[#34D399]">
              <BookOpen size={48} className="transition-transform duration-500 group-hover:rotate-6" />
            </div>
            <h3 className="text-2xl font-semibold text-white tracking-tight mb-4">
              Math &amp; Computer Science Tutor
            </h3>
            <p className="text-white/60 font-light leading-relaxed">
              Help students work through mathematics and computer science coursework &mdash; breaking down tough concepts, building problem-solving habits, and making the material click.
            </p>
          </motion.div>

          {/* Card 3: Student Council */}
          <motion.div variants={cardRightVariants} className="group relative flex flex-col rounded-2xl p-8 bg-white/[0.04] backdrop-blur-[12px] border border-white/[0.08] transition-all duration-500 overflow-hidden hover:scale-[1.02] hover:border-[#4F8EF7]/40 hover:shadow-[0_0_24px_rgba(79,142,247,0.2)]">
            <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#4F8EF7]" />
            <div className="mb-6 text-[#4F8EF7]">
              <MessagesSquare size={48} className="transition-transform duration-500 group-hover:rotate-6" />
            </div>
            <h3 className="text-2xl font-semibold text-white tracking-tight mb-4">
              Student Council Member
            </h3>
            <p className="text-white/60 font-light leading-relaxed">
              Represented student interests, shaped campus policy, and built leadership through collaborative governance.
            </p>
          </motion.div>

          {/* Card 4: Film Winner (full width) */}
          <motion.div variants={cardLeftVariants} className="md:col-span-2 group relative flex flex-col rounded-2xl p-8 bg-white/[0.04] backdrop-blur-[12px] border border-white/[0.08] transition-all duration-500 overflow-hidden hover:scale-[1.02] hover:border-[#F5A623]/40 hover:shadow-[0_0_24px_rgba(245,166,35,0.2)]">
            <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#F5A623]" />

            {/* Scan-line sweep easter egg */}
            <div className="absolute inset-0 pointer-events-none opacity-0 mix-blend-overlay animate-scan-sweep bg-gradient-to-r from-transparent via-[#F5A623]/30 to-transparent w-[30%]" />

            <div className="mb-6 text-[#F5A623]">
              <Clapperboard size={48} className="transition-transform duration-500 group-hover:rotate-6" />
            </div>

            <div className="mb-4">
              <h3 className="text-2xl font-semibold text-white tracking-tight mb-3">
                National Short Film Winner
              </h3>
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-white/70">
                🇮🇳 India
              </div>
            </div>

            <p className="text-white/60 font-light leading-relaxed">
              Directed and acted in a short film &quot;Pratiksha&quot; recognised at the national level, merging visual storytelling with creative direction. <a href="https://youtu.be/044ikPP2ZuY?si=DzchvJz1iNivN5Q5" target="_blank" rel="noopener noreferrer" className="text-[#F5A623] hover:underline">Click here</a> to watch it.
            </p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
