export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    skills: [
      "Python",
      "Go",
      "Java",
      "C",
      "C++",
      "SQL",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind",
      "R",
    ],
  },
  {
    name: "Frameworks",
    skills: ["React", "Next.js", "Flask", "TensorFlow", "Pandas", "Matplotlib"],
  },
  {
    name: "Developer Tools",
    skills: ["Git", "AWS", "Kubernetes", "Vim", "VS Code", "Tableau", "Linux"],
  },
  {
    name: "Libraries",
    skills: [
      "Gin",
      "Pandas",
      "TensorFlow",
      "Colly",
      "MoviePy",
      "PyPDF",
      "Librosa",
      "Seaborn",
      "Selenium",
    ],
  },
];
