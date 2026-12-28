"use client";

import { motion } from "framer-motion";
import DriftWall, { DriftWallItem } from "./DriftWall";

interface Entry {
  title: string;
  subtitle: string;
  tag: string;
  accent: string;
  href?: string;
}

const ENTRIES: Entry[] = [
  { title: "VP Events", subtitle: "SMCS Society", tag: "LEADERSHIP", accent: "#A78BFA" },
  { title: "Fireside Panel", subtitle: "SMCS Society event", tag: "EVENT", accent: "#A78BFA" },
  { title: "PEI Tech Week", subtitle: "Hackathon", tag: "EVENT", accent: "#A78BFA" },
  { title: "HackwithSMCSS", subtitle: "Upcoming hackathon", tag: "UPCOMING", accent: "#A78BFA" },
  { title: "Math & CS Tutor", subtitle: "Coursework support", tag: "TEACHING", accent: "#34D399" },
  { title: "Student Council", subtitle: "Council member", tag: "GOVERNANCE", accent: "#4F8EF7" },
  {
    title: "Pratiksha",
    subtitle: "National Short Film Winner",
    tag: "FILM · INDIA",
    accent: "#F5A623",
    href: "https://youtu.be/044ikPP2ZuY?si=DzchvJz1iNivN5Q5",
  },
];

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Render an entry as a 600x400 SVG card and return it as a data URI. */
const tileImage = ({ title, subtitle, tag, accent }: Entry): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
  <defs>
    <radialGradient id="g" cx="15%" cy="0%" r="110%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.45"/>
      <stop offset="60%" stop-color="#16161a" stop-opacity="1"/>
    </radialGradient>
  </defs>
  <rect width="600" height="400" fill="#16161a"/>
  <rect width="600" height="400" fill="url(#g)"/>
  <rect x="0" y="0" width="12" height="400" fill="${accent}"/>
  <text x="48" y="80" font-family="ui-monospace,Menlo,monospace" font-size="26" letter-spacing="4" fill="${accent}">${escapeXml(tag)}</text>
  <text x="48" y="250" font-family="Inter,Helvetica,Arial,sans-serif" font-weight="700" font-size="60" fill="#ffffff">${escapeXml(title)}</text>
  <text x="48" y="310" font-family="Inter,Helvetica,Arial,sans-serif" font-size="32" fill="#ffffff" fill-opacity="0.6">${escapeXml(subtitle)}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

// 9 columns fill a full-width screen. Repeating the 7 entries 4 times gives each
// column 4 different tiles (7 and 9 share no factor, so no column repeats).
const COLUMNS = 9;
const items: DriftWallItem[] = [...ENTRIES, ...ENTRIES, ...ENTRIES, ...ENTRIES].map((e) => ({
  image: tileImage(e),
  title: `${e.title} — ${e.subtitle}`,
  href: e.href,
}));

export default function Extras() {
  return (
    <section id="leadership" className="relative w-full bg-site pt-24 md:pt-32 pb-8 md:pb-12 flex flex-col items-center z-30">
      <div className="max-w-6xl mx-auto w-full px-6">
        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-12 md:mb-16 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 tracking-tight mb-4">
            Leadership &amp; Experience
          </h2>
          <div className="w-[60px] h-[2px] bg-white/20 mb-6 rounded-full" />
          <p className="text-white/60 text-lg md:text-xl italic font-light">
            Leading teams, building community.
          </p>
        </motion.div>
      </div>

      {/* Full-bleed wall: spans the whole viewport width, outside the max-width container */}
      <motion.div
        className="w-full"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        style={{ height: 600 }}
      >
        <DriftWall
          items={items}
          columns={COLUMNS}
          tileWidth={200}
          tileHeight={132}
          gap={18}
          tilt={16}
          turn={-14}
          perspective={1200}
          depth={120}
          speed={42}
          direction="up"
          variance={0.45}
          parallax={0.6}
          lift={64}
          fade={0.6}
          dim={0.55}
          overlayColor="#0b0b0c"
        />
      </motion.div>
    </section>
  );
}
