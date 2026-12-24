"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  year: string;
  link: string;
  /** Accent colour for the project's card. */
  accent: string;
};

const works: Project[] = [
  {
    id: 1,
    title: "ReHarvest",
    category: "Startup • Marketplace • 1st Place PitchBattle",
    description: "A commission-based marketplace connecting PEI farms and community gardens with Charlottetown buyers for surplus and imperfect produce, using dynamic pricing to clear inventory before spoilage. Validated the model through customer discovery calls with farmers and buyers, and built the pitch deck and revenue model.",
    year: "2026",
    link: "",
    accent: "#7ddc8a",
  },
  {
    id: 2,
    title: "PingMe",
    category: "AI Agent • Automation",
    description: "An AI agent that aggregates UPEI Moodle coursework and Outlook email into scheduled daily and weekly briefings, and answers natural-language questions about upcoming work.",
    year: "",
    link: "",
    accent: "#7aa8ff",
  },
  {
    id: 3,
    title: "Historic Aerial Photo Localization",
    category: "Computer Vision • Research • MCS 3950",
    description: "A computer vision pipeline that geolocates ~1950s oblique aerial photographs of PEI by matching them against modern 2 m-resolution reference imagery. Owned reference data preparation and the retrieval stage for a four-person team.",
    year: "",
    link: "",
    accent: "#e8b86b",
  },
  {
    id: 4,
    title: "Highway Watch",
    category: "Hardware • Sensors • AVC Hackathon",
    description: "A pole-mounted detection node combining radar, thermal and IR cameras to detect large wildlife near highways and alert drivers inside a geofenced zone. Built at an AVC hackathon and advanced to SparkTank.",
    year: "",
    link: "",
    accent: "#ff8a65",
  },
  {
    id: 5,
    title: "The Road Not Taken",
    category: "Game Design • Pitch • CS 3110",
    description: "A story-driven isometric 3D adventure following two separated siblings, built around a branching choice system where decisions accumulate into character traits that decide which narrative paths stay open. Produced the full pitch covering story, core mechanic and art direction.",
    year: "",
    link: "",
    accent: "#c792ea",
  },
  {
    id: 6,
    title: "Portfolio Website",
    category: "Web Application • Design",
    description: "A personal portfolio website highlighting my skills and projects with Next.js, TypeScript, Tailwind CSS and Framer Motion.",
    year: "2026",
    link: "",
    accent: "#5ee0d0",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="relative w-full bg-[#121212] py-24 md:py-48 px-6 md:px-12 xl:px-24 rounded-t-[3rem] -mt-12 z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 h-full"
        >
          <h2 className="text-5xl md:text-8xl font-medium tracking-tighter text-white">
            Selected <br className="hidden md:block" /> Projects
          </h2>
          <p className="text-gray-400 max-w-sm text-lg md:text-xl font-light">
            Some stuff I built to learn new things.
            <br /> PS: I&apos;m a beginner but I don&apos;t plan on staying one.
          </p>
        </motion.div>

        {/* Cards pin and stack on top of each other as the page scrolls. */}
        <ScrollStack
          useWindowScroll
          smoothScroll={false}
          stackPosition="18%"
          itemDistance={100}
          itemStackDistance={24}
          itemScale={0.04}
          baseScale={0.85}
          dimAmount={0.2}
          holdDistance={200}
        >
          {works.map((project) => {
            const hasLink = project.link.trim() !== "";
            return (
              <ScrollStackItem
                key={project.id}
                itemClassName="flex flex-col justify-between overflow-hidden !p-8 md:!p-12 min-h-[22rem] md:min-h-[26rem]"
              >
                {/* Accent glow in the corner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-full blur-3xl opacity-25"
                  style={{ background: project.accent }}
                />

                <div className="relative flex justify-between items-start gap-6">
                  <span className="text-xs md:text-sm font-mono tracking-widest uppercase text-white/50">{project.category}</span>
                  <span className="shrink-0 font-mono text-2xl md:text-3xl" style={{ color: project.accent }}>
                    {String(project.id).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative mt-auto pt-10">
                  {project.year && <p className="text-white/40 font-mono text-sm mb-3">{project.year}</p>}
                  <div className="flex items-end justify-between gap-6">
                    <div>
                      <h3 className="text-3xl md:text-5xl font-semibold text-white tracking-tight mb-4">{project.title}</h3>
                      <p className="text-gray-400 font-light text-base md:text-lg max-w-3xl leading-relaxed">{project.description}</p>
                    </div>
                    {hasLink && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title}`}
                        className="shrink-0 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-white text-white hover:text-black transition-colors duration-300"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </ScrollStackItem>
            );
          })}
        </ScrollStack>
      </div>
    </section>
  );
}
