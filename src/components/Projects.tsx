"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  year: string;
  link: string;
};

const works: Project[] = [
  {
    id: 1,
    title: "ReHarvest",
    category: "Startup • Marketplace • 1st Place PitchBattle",
    description: "A commission-based marketplace connecting PEI farms and community gardens with Charlottetown buyers for surplus and imperfect produce, using dynamic pricing to clear inventory before spoilage. Validated the model through customer discovery calls with farmers and buyers, and built the pitch deck and revenue model.",
    year: "2026",
    link: "",
  },
  {
    id: 2,
    title: "PingMe",
    category: "AI Agent • Automation",
    description: "An AI agent that aggregates UPEI Moodle coursework and Outlook email into scheduled daily and weekly briefings, and answers natural-language questions about upcoming work.",
    year: "",
    link: "",
  },
  {
    id: 3,
    title: "Historic Aerial Photo Localization",
    category: "Computer Vision • Research • MCS 3950",
    description: "A computer vision pipeline that geolocates ~1950s oblique aerial photographs of PEI by matching them against modern 2 m-resolution reference imagery. Owned reference data preparation and the retrieval stage for a four-person team.",
    year: "",
    link: "",
  },
  {
    id: 4,
    title: "Highway Watch",
    category: "Hardware • Sensors • AVC Hackathon",
    description: "A pole-mounted detection node combining radar, thermal and IR cameras to detect large wildlife near highways and alert drivers inside a geofenced zone. Built at an AVC hackathon and advanced to SparkTank.",
    year: "",
    link: "",
  },
  {
    id: 5,
    title: "The Road Not Taken",
    category: "Game Design • Pitch • CS 3110",
    description: "A story-driven isometric 3D adventure following two separated siblings, built around a branching choice system where decisions accumulate into character traits that decide which narrative paths stay open. Produced the full pitch covering story, core mechanic and art direction.",
    year: "",
    link: "",
  },
  {
    id: 6,
    title: "Portfolio Website",
    category: "Web Application • Design",
    description: "A personal portfolio website highlighting my skills and projects with Next.js, TypeScript, Tailwind CSS and Framer Motion.",
    year: "2026",
    link: "",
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
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 h-full"
        >
          <h2 className="text-5xl md:text-8xl font-medium tracking-tighter text-white">
            Selected <br className="hidden md:block" /> Projects
          </h2>
          <p className="text-gray-400 max-w-sm text-lg md:text-xl font-light">
            Some stuff I built to learn new things.
            <br /> PS: I&apos;m a beginner but I don&apos;t plan on staying one.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {works.map((project, i) => {
            // Only render a real link when the project has a destination;
            // otherwise the card is a non-navigating block (same visuals).
            const hasLink = project.link.trim() !== "";
            const isExternal = /^https?:\/\//.test(project.link);
            const Card = hasLink ? motion.a : motion.div;
            const linkProps = hasLink
              ? {
                  href: project.link,
                  ...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {}),
                }
              : {};
            return (
            <Card
              {...linkProps}
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl p-8 md:p-10 min-h-[400px] md:min-h-[500px] border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-500 backdrop-blur-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex justify-between items-start z-10">
                <span className="text-sm font-mono tracking-widest uppercase text-white/50">{project.category}</span>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 group-hover:bg-white text-white group-hover:text-black transition-all duration-300 transform group-hover:scale-110">
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>

              <div className="z-10 mt-auto pt-10">
                <p className="text-white/40 font-mono text-sm mb-4">{project.year}</p>
                <h3 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-500 transition-all duration-500">
                  {project.title}
                </h3>
                <p className="text-gray-400 font-light text-lg max-w-md group-hover:text-white/80 transition-colors duration-500">
                  {project.description}
                </p>
              </div>
            </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
