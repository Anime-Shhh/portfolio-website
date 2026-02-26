export interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  imageSrc?: string;
  initials: string;
  gradientFrom: string;
  gradientTo: string;
}

export const projects: Project[] = [
  {
    title: "osu! Beatmap Generator",
    description:
      "Trained a sequence-to-sequence Transformer that converts .mp3 into structured .osu beatmaps, achieving 70% next-token validation accuracy. Built an end-to-end data pipeline processing 1,200+ beatmaps with Mel spectrograms via Librosa.",
    tech: ["Python", "PyTorch", "Librosa", "Next.js", "Modal"],
    link: "https://github.com/Anime-Shhh/osu-beatmap-generator",
    initials: "OB",
    gradientFrom: "#7c3aed",
    gradientTo: "#581c87",
  },
  {
    title: "AnyManga",
    description:
      "Full-stack manga reading and download web app using a Go-based backend and Next.js frontend. High-performance asynchronous scraping with Go routines and Colly, reducing processing time by over 95%.",
    tech: ["Go", "Next.js", "Supabase", "Colly"],
    link: "https://github.com/Anime-Shhh/AnyManga-Backend",
    initials: "AM",
    gradientFrom: "#9333ea",
    gradientTo: "#3730a3",
  },
  {
    title: "Storytell",
    description:
      "RAG web app letting users interact with uploaded files in source-grounded conversations. Uses OpenAI embeddings for semantic search and Supabase vector database for secure, session-based retrieval.",
    tech: ["Python", "Flask", "Three.js", "Supabase", "RAG"],
    link: "https://github.com/Anime-Shhh/Storytell",
    initials: "ST",
    gradientFrom: "#4f46e5",
    gradientTo: "#6d28d9",
  },
  {
    title: "RU Networking",
    description:
      "Optimized Rutgers' Course Scheduling Platform, reducing scheduling time by 70%+. Built a student advisor using OpenAI trained on 200+ Rutgers documents. Won first place in Verizon Smart Campus Challenge.",
    tech: ["Next.js", "PostgreSQL", "OpenAI", "Supabase"],
    link: "https://github.com/adamya-singh/ru-networking",
    initials: "RU",
    gradientFrom: "#c026d3",
    gradientTo: "#7e22ce",
  },
  {
    title: "SoundSight",
    description:
      "Audio classification model built on a ResNet-based CNN architecture. Processes audio spectrograms through deep convolutional layers for robust sound recognition and classification tasks.",
    tech: ["Python", "PyTorch", "ResNet", "CNN"],
    link: "https://github.com/Anime-Shhh/SoundSight",
    initials: "SS",
    gradientFrom: "#6d28d9",
    gradientTo: "#a21caf",
  },
];
