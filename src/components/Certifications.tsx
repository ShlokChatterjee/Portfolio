"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import ReflectiveCard from "./ReflectiveCard";
import "./Certifications.css";

type Certification = {
  id: string;
  title: string;
  issuer: string;
  badge: string;
  status: string;
  statusColor: string;
  tint: string;
  /** Empty until the certificate is issued. */
  link: string;
  about: string;
  /** Courses listed on the back of the card. */
  courses: string[];
};

const certifications: Certification[] = [
  {
    id: "ibm",
    title: "IBM AI Engineering Professional Certificate",
    issuer: "Issued by IBM via Coursera",
    badge: "IBM",
    status: "Completed",
    statusColor: "#22c55e",
    tint: "#dce6ff",
    link: "https://coursera.org/share/f266ec5d9fc4bb46cfe5fca8975e7986",
    about:
      "A 10-course program covering software engineering fundamentals, AI and generative AI, prompt engineering, web basics, and building AI-powered applications with Python and Flask.",
    courses: [
      "Introduction to Software Engineering",
      "Introduction to Artificial Intelligence (AI)",
      "Generative AI: Introduction and Applications",
      "Generative AI: Prompt Engineering Basics",
      "Introduction to HTML, CSS, & JavaScript",
      "Python for Data Science, AI & Development",
      "Developing AI Applications with Python and Flask",
      "Building Generative AI-Powered Applications with Python",
      "Generative AI: Elevate your Software Development Career",
      "Software Developer Career Guide and Interview Preparation",
    ],
  },
  {
    id: "stanford-ml",
    title: "Machine Learning Specialization",
    issuer: "Stanford University · Andrew Ng",
    badge: "Stanford",
    status: "In progress",
    statusColor: "#f59e0b",
    tint: "#ffe0dc",
    link: "",
    about:
      "Andrew Ng's three-course specialization on the foundations of machine learning. Currently enrolled.",
    courses: [
      "Supervised Machine Learning: Regression and Classification",
      "Advanced Learning Algorithms",
      "Unsupervised Learning, Recommenders, Reinforcement Learning",
    ],
  },
];

const CARD_HEIGHT = 480;

// React 18 has no typed `inert` prop; an empty string renders the attribute.
// It keeps the hidden face's buttons and link out of the tab order.
const inertWhen = (hidden: boolean) => (hidden ? ({ inert: "" } as Record<string, string>) : {});

// Shared look for both faces of a card.
const cardProps = {
  theme: "dark" as const,
  width: "100%",
  height: CARD_HEIGHT,
  metalness: 1,
  roughness: 0.3,
  blurStrength: 6,
  shine: 1,
  glare: 0.5,
  tiltStrength: 8,
};

function CertificateLink({ cert }: { cert: Certification }) {
  const stop = (e: MouseEvent | KeyboardEvent) => e.stopPropagation();
  if (!cert.link) {
    return (
      <span
        className="cert-link cert-link--disabled"
        title="Certificate link available once completed"
        aria-label="Certificate link available once completed"
      >
        <ArrowUpRight className="w-5 h-5" />
      </span>
    );
  }
  return (
    <a
      href={cert.link}
      target="_blank"
      rel="noopener noreferrer"
      onClick={stop}
      onKeyDown={stop}
      className="cert-link"
      aria-label={`View ${cert.title} certificate`}
      title="View certificate"
    >
      <ArrowUpRight className="w-5 h-5" />
    </a>
  );
}

function FlipCard({ cert, index }: { cert: Certification; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);
  // The flip buttons handle keyboard users; this stops their click
  // from also reaching the card's own click handler.
  const flipButton = (e: MouseEvent) => {
    e.stopPropagation();
    toggle();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="cert-flip"
      style={{ height: CARD_HEIGHT }}
      onClick={toggle}
    >
      <div className={`cert-flip__inner${flipped ? " is-flipped" : ""}`}>
        {/* Front */}
        <div className="cert-flip__face" aria-hidden={flipped} {...inertWhen(flipped)}>
          <ReflectiveCard {...cardProps} tint={cert.tint}>
            <div className="reflective-card__header">
              <span className="reflective-card__badge">{cert.badge}</span>
              <span className="reflective-card__status" style={{ ["--rc-status" as string]: cert.statusColor }}>
                <span className="reflective-card__dot" />
                {cert.status}
              </span>
            </div>
            <div className="reflective-card__identity">
              <h3 className="cert-title">{cert.title}</h3>
              <p className="reflective-card__role">{cert.issuer}</p>
            </div>
            <div className="reflective-card__footer">
              <button type="button" className="cert-flip-btn" onClick={flipButton}>
                <RotateCcw className="w-3.5 h-3.5" />
                Flip to read more
              </button>
              <CertificateLink cert={cert} />
            </div>
          </ReflectiveCard>
        </div>

        {/* Back */}
        <div className="cert-flip__face cert-flip__face--back" aria-hidden={!flipped} {...inertWhen(!flipped)}>
          {/* Softer light band on the back so the text stays readable */}
          <ReflectiveCard {...cardProps} tint={cert.tint} intro={false} metalness={0.45} shine={0.45} glare={0.3}>
            <div className="reflective-card__header">
              <span className="reflective-card__badge">About</span>
              <span className="reflective-card__status">{cert.courses.length} courses</span>
            </div>
            <div className="cert-back">
              <p className="cert-back__about">{cert.about}</p>
              <ol className="cert-back__courses">
                {cert.courses.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ol>
            </div>
            <div className="reflective-card__footer">
              <button type="button" className="cert-flip-btn" onClick={flipButton}>
                <RotateCcw className="w-3.5 h-3.5" />
                Flip back
              </button>
              <CertificateLink cert={cert} />
            </div>
          </ReflectiveCard>
        </div>
      </div>
    </motion.div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative w-full bg-site pt-8 md:pt-12 pb-24 md:pb-32 px-6 flex justify-center z-30">
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20"
        >
          <div className="pl-6 border-l-2 border-white/20">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">Certifications</h2>
          </div>
        </motion.div>

        {/* Cards side by side; stacked on small screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert, i) => (
            <FlipCard key={cert.id} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
