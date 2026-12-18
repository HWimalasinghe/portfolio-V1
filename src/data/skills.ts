import { Braces, Code2, Database, Layers3, Server, Terminal, type LucideIcon } from "lucide-react";

export type SkillGroup = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: string[];
};


export const skillGroups: SkillGroup[] = [
  {
    number: "01",
    title: "Frontend",
    description: "Building responsive and interactive web interfaces",
    icon: Code2,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "TypeScript",
    ],
  },
  {
    number: "02",
    title: "Backend",
    description: "Developing server-side applications and RESTful services",
    icon: Server,
    items: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JSP",
      "Java Servlets",
    ],
  },
  {
    number: "03",
    title: "Databases",
    description: "Working with relational and document databases",
    icon: Database,
    items: [
      "MySQL",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    number: "04",
    title: "Programming Languages",
    description: "Programming languages used in software development",
    icon: Braces,
    items: [
      "Java",
      "JavaScript",
      "TypeScript",
      "Python",
      "SQL",
    ],
  },
  {
    number: "05",
    title: "Developer Tools",
    description: "Tools for development, testing, and collaboration",
    icon: Terminal,
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Maven",
      "VS Code",
      "Electron",
    ],
  },
  {
    number: "06",
    title: "Software Development Concepts",
    description: "Understanding software architecture and engineering practices",
    icon: Layers3,
    items: [
      "MVC Architecture",
      "Layered Architecture",
      "Database Design",
      "Object-Oriented Programming",
      "API Integration",
      "Authentication & Authorization",
      "Microservices",
      "Version Control",
    ],
  },
];


export const interests = ["REST APIs", "Microservices", "AI/ML"];
