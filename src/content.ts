// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Animesh Jadhav",
  role: "CS + Data Science at Rutgers",
  summary:
    "I build machine learning systems end to end, from data pipelines and multi-GPU training to the infrastructure and apps that put models in front of people. Right now I research tool-using LLM agents for drug–gene interactions with Dr. Lei Yu, and I train generative models that turn songs into playable osu! beatmaps.",
  location: "New Brunswick, NJ",
  email: "animeshjadhav05@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/Anime-Shhh" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/animesh-jadhav-308a0a308/" },
    { label: "Email", href: "mailto:animeshjadhav05@gmail.com" },
  ],
  updated: "December 2026",
};

// Silhouette shown on the home menu. Add transparent-background PNG cut-outs
// (one per menu item: research, experience, projects, skills, contact) to
// public/avatar/ and list them here, e.g. "/avatar/research.png".
// While empty, an abstract figure is used.
export const avatar: { poses: string[] } = { poses: [] };

export type Entry = {
  title: string;
  org: string;
  context?: string;
  date: string;
  href?: string;
  points: string[];
  tags: string[];
};

export const experience: Entry[] = [
  {
    title: "Database SRE Intern",
    org: "Concentrix",
    date: "Jun – Sep 2026",
    points: [
      "Provisioned a secured three-VM Percona MongoDB sharded cluster with Ansible and GitLab CI/CD, including PBM point-in-time backups and Grafana Alloy telemetry. Load-tested it and traced router saturation to scatter-gather queries that missed the shard key.",
      "Built a CI/CD and Ansible workflow for rolling upgrades of live database clusters: balancer control, serial replica-set restarts, feature-compatibility transitions, and validation gates before and after each step.",
      "Ran LiteLLM on Kubernetes with retries, circuit breakers, and fallback routing. Patched a pgvector connector for RAG embedding storage and shipped its image to Harbor through GitLab CI/CD.",
    ],
    tags: ["MongoDB", "Ansible", "Kubernetes", "GitLab CI/CD", "LiteLLM", "pgvector"],
  },
  {
    title: "Software Engineering Intern",
    org: "Verizon × Rutgers",
    context: "Winner, Verizon Smart Campus Challenge",
    date: "Feb 2025",
    href: "https://github.com/adamya-singh/ru-networking",
    points: [
      "Built a Next.js course-planning and peer-networking platform with a team of six, pulling course listings, sections, and academic resources scattered across university pages into one searchable app.",
      "Designed the PostgreSQL/Supabase data flows for course search, section lookup, meeting-time aggregation, and saved schedules, with filters for subject, campus, and open seats.",
      "Added a streaming OpenAI Assistants advisor with file search over Rutgers academic documents, plus Supabase OAuth for saved plans and profiles.",
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "OpenAI"],
  },
];

export const research: Entry[] = [
  {
    title: "Undergraduate Researcher",
    org: "Rutgers Aresty · AI for Medical Devices (AIM)",
    context: "Advised by Dr. Lei Yu",
    date: "Summer 2026 – Present",
    points: [
      "Building a tool-augmented LLM agent that answers drug–drug–gene interaction questions: how two medicines interact, how a patient's genetic result changes that, and which sources back each claim.",
      "Own the drug–drug interaction and regulatory-label tool. It resolves brand and generic aliases, prefers versioned DailyMed label passages, falls back to an offline index of 160,235 DDInter pairs, and reports citations and evidence gaps explicitly.",
      "Benchmarked tool routing on Rutgers' Amarel HPC cluster across Llama 3.2 3B, gpt-oss 120B, and DeepSeek-R1 70B, using a locally restored CPIC pharmacogenomics database and Ollama on multi-GPU nodes.",
      "Started by taking apart biomedical foundation models (IBM MAMMAL, BioMistral) to test which components can be reused; presented the project at the Aresty lightning talks in November 2026.",
    ],
    tags: ["LangChain", "Ollama", "Python", "SQLite", "Slurm", "CPIC", "DailyMed"],
  },
  {
    title: "Undergraduate Research Assistant",
    org: "Rutgers Computer Science",
    context: "Medical vision-language models",
    date: "Dec 2025 – Apr 2026",
    points: [
      "Studied whether medical vision-language models can tell a caption describing a finding from one saying the finding is absent.",
      "Built PyTorch, Hugging Face, and OpenCLIP evaluation pipelines for retrieval and multiple-choice negation tests across fundus (45-label RFMiD), OCT, and chest X-ray cohorts.",
      "Analyzed failure cases to characterize where CLIP-style models such as BiomedCLIP ignore negation or hallucinate findings.",
    ],
    tags: ["PyTorch", "OpenCLIP", "Hugging Face", "Pandas"],
  },
];

export type Project = {
  name: string;
  blurb: string;
  date: string;
  href: string;
  live?: { label: string; href: string };
  points: string[];
  tags: string[];
  stats?: { value: string; label: string }[];
};

export const featured: Project = {
  name: "osu-gen",
  blurb: "Turn any song into a playable osu!standard beatmap. Trained from scratch, runs on your own GPU.",
  date: "Jul 2025 – Present",
  href: "https://github.com/Anime-Shhh/osu-gen",
  live: {
    label: "Try it in Colab",
    href: "https://colab.research.google.com/github/Anime-Shhh/osu-gen/blob/main/notebooks/osu-gen-colab.ipynb",
  },
  points: [
    "A three-stage cascade with 116M parameters in total: a 16M beat and tempo tracker, a 51M masked discrete diffusion model that writes rhythm on a 24-slot beat grid, and a 49M rectified-flow model that places notes and draws sliders.",
    "Trained on about 130K ranked charts with 2×A100 DDP, bf16, and EMA. Song-grouped splits use GPU audio fingerprinting that survives nightcore speed-ups, which removed 440 groups that would have leaked across splits.",
    "Ships as a local FastAPI web app, CLI, and Colab notebook, with a one-click Windows installer, verified resumable downloads, and in-app updates with rollback. Inference peaks at about 1 GB of GPU memory.",
  ],
  tags: ["PyTorch", "Diffusion", "Rectified flow", "DDP", "Slurm", "FastAPI"],
  stats: [
    { value: "0.677", label: "onset F1 @ 25 ms (two human mappers: 0.732)" },
    { value: "99.7%", label: "of generated maps valid" },
    { value: "0.06★", label: "mean error vs. requested difficulty" },
  ],
};

export const projects: Project[] = [
  {
    name: "AnyManga",
    blurb: "A manga reader that aggregates five-plus sources behind one fast API.",
    date: "Dec 2025 – Present",
    href: "https://github.com/Anime-Shhh/AnyManga-Backend",
    points: [
      "Go/Gin REST API with prioritized source routing and automatic failover when a provider is down or missing a chapter.",
      "Layered TTL caches, request coalescing, and background prefetch of upcoming pages; token-bucket rate limits and hardened image proxying.",
      "Runs as a least-privilege Windows service behind Tailscale Funnel, with race tests, browser regressions, and production health checks in CI.",
    ],
    tags: ["Go", "Gin", "Next.js", "TypeScript"],
  },
  {
    name: "Storytell",
    blurb: "Chat with your documents, with answers grounded in the passages they came from.",
    date: "Feb 2025",
    href: "https://github.com/Anime-Shhh/Storytell",
    live: { label: "storytell.vercel.app", href: "https://storytell.vercel.app" },
    points: [
      "RAG pipeline with semantic chunking, OpenAI embeddings, and Supabase vector search, scoped to each user's session.",
    ],
    tags: ["Python", "Flask", "Supabase", "RAG"],
  },
  {
    name: "SoundSight",
    blurb: "Environmental sound classification from spectrograms.",
    date: "Feb 2026",
    href: "https://github.com/Anime-Shhh/SoundSight",
    points: ["ResNet-style CNN trained on ESC-50 mel spectrograms with torchaudio, running on Modal GPUs."],
    tags: ["PyTorch", "torchaudio", "Modal"],
  },
];

// More projects from GitHub, newest first by when they were started.
export const moreProjects: Project[] = [
  {
    name: "Flight Reservation System",
    blurb: "Desktop travel-booking app with separate customer, representative, and admin roles.",
    date: "Apr 2026",
    href: "https://github.com/Anime-Shhh/Prin-Info-Final",
    points: [
      "Java Swing interface over a MySQL database through JDBC: sign-in, flight search and booking, role dashboards, CRUD screens, reports, alerts, and customer Q&A.",
      "Relational schema and seed data written in SQL, with demo accounts for every role. Built for Rutgers' Principles of Information and Data Management.",
    ],
    tags: ["Java", "Swing", "MySQL", "JDBC", "Maven"],
  },
  {
    name: "Course Registration System",
    blurb: "Command-line enrollment system for students, sections, and schedules.",
    date: "Feb 2026",
    href: "https://github.com/Anime-Shhh/softMeth_project1",
    points: [
      "Object-oriented Java design covering students, majors, standing, instructors, classrooms, and timed sections, with validation for dates, times, and schedule conflicts.",
      "Fully documented with Javadoc. Built for Rutgers' Software Methodology course.",
    ],
    tags: ["Java", "OOP", "Javadoc"],
  },
  {
    name: "Sonar Radar",
    blurb: "A sweeping ultrasonic radar with sound detection, built at an IEEE naval hackathon.",
    date: "Mar 2025",
    href: "https://github.com/Anime-Shhh/IEEE-Project",
    points: [
      "Arduino firmware drives a stepper motor through a full rotation, takes an ultrasonic range reading every 5°, and flags sound peaks from a microphone sensor.",
      "A Processing sketch reads the serial stream and draws a live radar sweep with the last reading at every angle.",
    ],
    tags: ["Arduino", "C++", "Processing", "Hardware"],
  },
  {
    name: "Rotify",
    blurb: "Turns a PDF into a narrated short-form video with timed subtitles.",
    date: "Jan 2025",
    href: "https://github.com/Anime-Shhh/rotify",
    points: [
      "Extracts text with PyPDF2, narrates it with gTTS, transcribes the audio with AssemblyAI for word timings, and burns synced captions over gameplay footage with MoviePy.",
    ],
    tags: ["Python", "MoviePy", "gTTS", "AssemblyAI"],
  },
  {
    name: "AI Web Scraper",
    blurb: "Ask questions about any web page and get answers from a local LLM.",
    date: "Jan 2025",
    href: "https://github.com/Anime-Shhh/AI-Web-Scraper",
    points: [
      "Streamlit app that loads a page in headless Selenium, cleans it with BeautifulSoup, splits it into chunks, and has an Ollama model extract what you asked for.",
    ],
    tags: ["Python", "Streamlit", "Selenium", "Ollama"],
  },
  {
    name: "Weather Wallpaper",
    blurb: "A page whose background follows the live weather and time of day in any city.",
    date: "Nov 2024",
    href: "https://github.com/Anime-Shhh/background-changer",
    points: ["Vanilla JavaScript front end on the OpenWeather API that swaps themed backgrounds and shows current conditions."],
    tags: ["JavaScript", "HTML", "CSS", "OpenWeather API"],
  },
];

// Smaller builds and coursework, newest first.
export const archive: { name: string; note: string; date: string; href: string; lang: string }[] = [
  { name: "Agent", note: "CLI coding agent with Gemini function calling and file tools", date: "Aug 2025", href: "https://github.com/Anime-Shhh/Agent", lang: "Python" },
  { name: "Asteroids", note: "Arcade space shooter with collision and splitting rocks", date: "Jan 2025", href: "https://github.com/Anime-Shhh/Astroid-Game", lang: "Python · Pygame" },
  { name: "Bookbot", note: "Word and character frequency report for an entire book", date: "Jan 2025", href: "https://github.com/Anime-Shhh/bookbot", lang: "Python" },
  { name: "Sudoku Solver", note: "Backtracking solver for any valid board", date: "Sep 2024", href: "https://github.com/Anime-Shhh/Sudoku-Solver", lang: "Java" },
  { name: "Tic-Tac-Toe", note: "Terminal game against a random-move computer", date: "Sep 2024", href: "https://github.com/Anime-Shhh/TicTacToe-C", lang: "C" },
  { name: "CS112", note: "Data structures assignments from Rutgers CS112", date: "Spring 2024", href: "https://github.com/Anime-Shhh/CS112", lang: "Java" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "Go", "SQL", "Java", "C++", "R"] },
  { group: "ML", items: ["PyTorch", "Hugging Face", "OpenCLIP", "scikit-learn", "LangChain", "Ollama", "NumPy", "Pandas"] },
  { group: "Systems", items: ["Kubernetes", "Docker", "Ansible", "Terraform", "GitLab CI/CD", "Slurm", "Linux"] },
  { group: "Data & web", items: ["PostgreSQL", "MongoDB", "pgvector", "Supabase", "FastAPI", "Next.js", "React"] },
];

export const education = {
  school: "Rutgers University–New Brunswick",
  degree: "B.S. Computer Science and Data Science",
  date: "2023 – May 2027",
  details: [
    "GPA 3.6 · Dean's List",
    "Machine Learning, Artificial Intelligence, Algorithms, Data Structures, Linear Algebra, Databases, Systems Programming, Computer Architecture",
  ],
};
