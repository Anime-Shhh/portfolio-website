"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const coursework = [
  "Computer Architecture",
  "Linear Algebra",
  "Systems Programming",
  "Database Management",
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Algorithms",
  "Data Structures",
  "Discrete Mathematics",
];

const awards = ["Verizon Smart Campus Challenge Winner", "Dean's List"];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#f5f3ff] mb-2">
            Education
          </h2>
          <div className="w-16 h-1 bg-[#7c3aed] rounded-full mb-8" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-[#1a0a2e80] border border-[rgba(139,92,246,0.2)] rounded-2xl p-8"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-[#f5f3ff]">
                Rutgers University &mdash; New Brunswick
              </h3>
              <p className="text-[#a78bfa] font-medium">
                B.S. in Computer Science and Data Science
              </p>
            </div>
            <div className="mt-2 md:mt-0 text-right">
              <p className="text-[#c4b5fd] text-sm">Aug 2023 &ndash; May 2027</p>
              <p className="text-[#7c3aed] font-bold text-lg">GPA: 3.6</p>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-sm font-semibold text-[#f5f3ff] uppercase tracking-wider mb-3">
              Relevant Coursework
            </h4>
            <div className="flex flex-wrap gap-2">
              {coursework.map((course, i) => (
                <motion.span
                  key={course}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  className="px-3 py-1.5 bg-[rgba(124,58,237,0.1)] text-[#a78bfa] border border-[rgba(124,58,237,0.2)] rounded-lg text-sm"
                >
                  {course}
                </motion.span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#f5f3ff] uppercase tracking-wider mb-3">
              Honors & Awards
            </h4>
            <div className="flex flex-wrap gap-2">
              {awards.map((award) => (
                <span
                  key={award}
                  className="px-3 py-1.5 bg-[rgba(124,58,237,0.2)] text-[#a78bfa] border border-[rgba(124,58,237,0.3)] rounded-lg text-sm font-medium"
                >
                  {award}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
