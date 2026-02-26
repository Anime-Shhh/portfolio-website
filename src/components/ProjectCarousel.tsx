"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects, type Project } from "@/lib/projects";

function ProjectCard({
  project,
  isActive,
}: {
  project: Project;
  isActive: boolean;
}) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`block shrink-0 w-[320px] md:w-[400px] transition-all duration-500 ${
        isActive ? "scale-100 opacity-100" : "scale-95 opacity-60"
      }`}
    >
      <div className="bg-[#1a0a2e99] border border-[rgba(139,92,246,0.2)] rounded-2xl overflow-hidden hover:border-[rgba(139,92,246,0.5)] transition-all duration-300 group h-full">
        <div
          className="h-48 flex items-center justify-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
          }}
        >
          {project.imageSrc ? (
            <img
              src={project.imageSrc}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-black/20" />
              <span className="text-5xl font-bold text-white/80 relative z-10 group-hover:scale-110 transition-transform duration-300">
                {project.initials}
              </span>
            </>
          )}
          <div
            className="absolute inset-0 opacity-80"
            style={{
              background: "linear-gradient(to top, #1a0a2e, transparent, transparent)",
            }}
          />
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-[#f5f3ff] mb-2 group-hover:text-[#7c3aed] transition-colors">
            {project.title}
          </h3>
          <p className="text-[#c4b5fd] text-sm leading-relaxed mb-4 line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-1 bg-[rgba(124,58,237,0.1)] text-[#a78bfa] rounded-md border border-[rgba(124,58,237,0.2)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}

export default function ProjectCarousel() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);
  const autoRef = useRef<NodeJS.Timeout | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const resetAutoScroll = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 10000);
  }, []);

  useEffect(() => {
    resetAutoScroll();
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, [resetAutoScroll]);

  useEffect(() => {
    if (!trackRef.current) return;
    const cardWidth = window.innerWidth >= 768 ? 416 : 336;
    const containerCenter = trackRef.current.parentElement!.clientWidth / 2;
    const scrollTarget = activeIndex * cardWidth - containerCenter + cardWidth / 2;
    trackRef.current.style.transform = `translateX(${-scrollTarget}px)`;
  }, [activeIndex]);

  const goTo = (index: number) => {
    setActiveIndex(index);
    resetAutoScroll();
  };

  const goNext = () => goTo((activeIndex + 1) % projects.length);
  const goPrev = () =>
    goTo((activeIndex - 1 + projects.length) % projects.length);

  return (
    <section id="projects" className="py-24 overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#f5f3ff] mb-2">
            Projects
          </h2>
          <div className="w-16 h-1 bg-[#7c3aed] rounded-full mb-8" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative"
      >
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-4 transition-transform duration-700 ease-out px-6"
          >
            {projects.map((project, i) => (
              <div key={project.title} onClick={() => goTo(i)} className="cursor-pointer">
                <ProjectCard
                  project={project}
                  isActive={i === activeIndex}
                />
              </div>
            ))}
          </div>
        </div>

        <div
          className="absolute left-0 top-0 bottom-0 w-16 pointer-events-none z-10"
          style={{ background: "linear-gradient(to right, #0a0015, transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-16 pointer-events-none z-10"
          style={{ background: "linear-gradient(to left, #0a0015, transparent)" }}
        />

        <button
          onClick={goPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#1a0a2ecc] backdrop-blur border border-[rgba(139,92,246,0.2)] rounded-full flex items-center justify-center text-[#f5f3ff] hover:bg-[#7c3aed] hover:text-white hover:border-[#7c3aed] transition-all"
          aria-label="Previous project"
        >
          ←
        </button>
        <button
          onClick={goNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#1a0a2ecc] backdrop-blur border border-[rgba(139,92,246,0.2)] rounded-full flex items-center justify-center text-[#f5f3ff] hover:bg-[#7c3aed] hover:text-white hover:border-[#7c3aed] transition-all"
          aria-label="Next project"
        >
          →
        </button>
      </motion.div>

      <div className="flex items-center justify-center gap-2 mt-8">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 rounded-full ${
              i === activeIndex
                ? "w-8 h-2 bg-[#7c3aed]"
                : "w-2 h-2 bg-[#c4b5fd4d] hover:bg-[#c4b5fd99]"
            }`}
            aria-label={`Go to project ${i + 1}`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl mx-auto mt-6 text-center px-6"
        >
          <p className="text-[#c4b5fd] text-sm">
            {projects[activeIndex].description}
          </p>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
