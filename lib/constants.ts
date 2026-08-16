export const siteConfig = {
  name: "Md. Mojnu Miah",
  shortName: "Mojnu",
  title: "Md. Mojnu Miah — Frontend Web Developer",
  role: "Frontend Web Developer",
  tagline: "I build fast, accessible interfaces with React & Next.js.",
  description:
    "Portfolio of Md. Mojnu Miah, a frontend web developer specializing in React.js, Next.js and Tailwind CSS — crafting performant, animated, SEO-friendly web experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mojnu.dev",
  email: "thisismojnu@gmail.com",
  phone: "+880 1788-262433",
  location: "Dhaka, Bangladesh",
  resumeUrl: "/resume.pdf",
  keywords: [
    "Mojnu Miah",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Web Developer Bangladesh",
    "JavaScript Engineer",
    "Tailwind CSS",
    "Portfolio",
  ],
  links: {
    github: "https://github.com/codedByMojnu",
    linkedin: "https://linkedin.com/in/mojnu0",
    twitter: "https://twitter.com/mojnuX",
    facebook: "https://facebook.com/mojnu0",
  },
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNavGroups = [
  {
    title: "Site",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/projects", label: "Projects" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/contact", label: "Contact" },
      { href: siteConfig.links.github, label: "GitHub" },
      { href: siteConfig.links.linkedin, label: "LinkedIn" },
    ],
  },
] as const;

export type SkillCategory = {
  category: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React.js", "Next.js", "Redux Toolkit", "Node.js", "Express.js"],
  },
  {
    category: "Styling & UI",
    items: ["Tailwind CSS", "Framer Motion", "shadcn/ui", "Bootstrap", "Material UI"],
  },
  {
    category: "Tooling & Platform",
    items: ["Git & GitHub", "Vercel", "Prisma", "REST APIs", "Figma to Code"],
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Frontend Engineer",
    company: "Xerexa Software",
    period: "Sep 2025 — Present",
    location: "Mohammadpur, Dhaka",
    points: [
      "Design and build responsive, accessible interfaces using React.js, Next.js and Tailwind CSS.",
      "Translate UI/UX designs into pixel-perfect, cross-browser production code.",
      "Collaborate with designers and backend engineers in a Git/GitHub-based workflow.",
      "Shipped 4+ client projects and led the landing-page design for each.",
    ],
  },
  {
    role: "Project Staff",
    company: "Pabna University of Science & Technology",
    period: "Jan 2024 — Apr 2025",
    location: "Pabna, Bangladesh",
    points: [
      "Maintained departmental websites and internal project-management tooling.",
      "Owned data entry, record keeping and reporting for the CSE department.",
      "Provided day-to-day administrative and IT support to faculty and staff.",
    ],
  },
];

export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  note?: string;
};

export const education: EducationItem[] = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    school: "Pabna University of Science & Technology",
    period: "2018 — 2024",
  },
];

export const siteNavHeight = 72;
