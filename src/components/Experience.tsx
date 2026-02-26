"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ExperienceItem {
  title: string;
  company: string;
  tech: string;
  date: string;
  bullets: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "Undergraduate Research Assistant",
    company: "Rutgers University, CS Department",
    tech: "Computer Vision & Vision-Language Models",
    date: "Dec 2025 – Present",
    bullets: [
      "Analyzing failure modes in vision-language models (VLMs) on negation-sensitive clinical reasoning tasks using 225K+ multimodal chest X-ray samples from the CheXpert dataset.",
      "Benchmarked 3+ VLMs (e.g., CLIP, BioMedCLIP) across 10+ controlled negation perturbation settings, implementing evaluation pipelines in PyTorch to measure robustness, calibration, and error distributions.",
    ],
  },
  {
    title: "Verizon/Rutgers Intern",
    company: "RU Networking",
    tech: "Next.js, PostgreSQL, OpenAI, Supabase",
    date: "Feb 2025",
    bullets: [
      "Optimized the Rutgers Course Scheduling Platform, reducing students' scheduling time by over 70% and winning first place in the Verizon Smart Campus Challenge.",
      "Implemented secure authentication and scalable data storage using Supabase with a team of 6, developing a full-stack application for Rutgers University.",
      "Integrated the Rutgers Schedule of Classes API serving data for 50,000+ students with real-time course updates.",
      "Developed a student advisor using OpenAI tools trained on 200+ Rutgers documents with a responsive Next.js interface.",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#f5f3ff] mb-2">
            Experience
          </h2>
          <div className="w-16 h-1 bg-[#7c3aed] rounded-full mb-8" />
        </motion.div>

        <div className="relative">
          <div
            className="absolute left-4 md:left-6 top-0 bottom-0 w-px"
            style={{
              background: "linear-gradient(to bottom, #7c3aed, rgba(124,58,237,0.5), transparent)",
            }}
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.2 }}
                className="relative pl-12 md:pl-16"
              >
                <div className="absolute left-2 md:left-4 top-1 w-4 h-4 bg-[#7c3aed] rounded-full border-4 border-[#0a0015]" />

                <div className="bg-[#1a0a2e80] border border-[rgba(139,92,246,0.2)] rounded-2xl p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-[#f5f3ff]">
                        {exp.title}
                      </h3>
                      <p className="text-[#a78bfa] font-medium">
                        {exp.company}
                      </p>
                      <p className="text-[#c4b5fd] text-sm font-[family-name:var(--font-geist-mono)]">
                        {exp.tech}
                      </p>
                    </div>
                    <p className="text-[#c4b5fd] text-sm mt-1 md:mt-0 whitespace-nowrap">
                      {exp.date}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, j) => (
                      <li
                        key={j}
                        className="text-[#c4b5fd] text-sm leading-relaxed flex gap-2"
                      >
                        <span className="text-[#7c3aed] mt-1 shrink-0">▸</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
