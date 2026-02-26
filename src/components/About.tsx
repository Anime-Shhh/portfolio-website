"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#f5f3ff] mb-2">
            About Me
          </h2>
          <div className="w-16 h-1 bg-[#7c3aed] rounded-full mb-8" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-6 text-[#c4b5fd] text-lg leading-relaxed"
        >
          <p>
            I&apos;m a Computer Science and Data Science student at Rutgers
            University with a passion for building things that live on the
            internet. My interests span full-stack development, artificial
            intelligence, and machine learning &mdash; and I&apos;m driven by a
            love for problem-solving and learning new technologies.
          </p>
          <p>
            Currently, I&apos;m working as an Undergraduate Research Assistant
            in Computer Vision, investigating vision-language model failures in
            negation-sensitive clinical reasoning tasks using 225K+ multimodal
            medical images. I&apos;ve also built tools ranging from AI-powered
            course schedulers to manga reading platforms and beatmap generators.
          </p>
          <p>
            When I&apos;m not coding, you can find me listening to music,
            playing osu!, or exploring new ideas at hackathons.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
