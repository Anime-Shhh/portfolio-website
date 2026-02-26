"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories } from "@/lib/skills";

function SkillPill({ skill, delay }: { skill: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{
        scale: 1.1,
        rotateX: 5,
        rotateY: 5,
        boxShadow: "0 0 20px rgba(124, 58, 237, 0.4)",
      }}
      className="px-4 py-2.5 bg-[#1a0a2e99] border border-[rgba(139,92,246,0.2)] rounded-xl text-sm text-[#f5f3ff]
                 cursor-default hover:border-[rgba(124,58,237,0.5)] hover:bg-[rgba(124,58,237,0.1)]
                 hover:text-[#a78bfa] select-none transition-colors duration-200"
      style={{ perspective: "600px" }}
    >
      {skill}
    </motion.div>
  );
}

export default function TechSkills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#f5f3ff] mb-2">
            Technical Skills
          </h2>
          <div className="w-16 h-1 bg-[#7c3aed] rounded-full mb-8 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-8 justify-center"
        >
          {skillCategories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(i)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                i === activeCategory
                  ? "bg-[#7c3aed] text-white shadow-lg shadow-[rgba(124,58,237,0.3)]"
                  : "bg-[#1a0a2e80] text-[#c4b5fd] border border-[rgba(139,92,246,0.2)] hover:border-[rgba(124,58,237,0.3)] hover:text-[#a78bfa]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          {skillCategories[activeCategory].skills.map((skill, i) => (
            <SkillPill key={skill} skill={skill} delay={i * 0.04} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
