export interface Skill {
  id: number;
  name: string;
  icon: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { id: 1, name: "HTML5", icon: "devicon-html5-plain" },
      { id: 2, name: "CSS3", icon: "devicon-css3-plain" },
      { id: 3, name: "JavaScript", icon: "devicon-javascript-plain" },
      { id: 4, name: "TypeScript", icon: "devicon-typescript-plain" },
      { id: 5, name: "React.js", icon: "devicon-react-original" },
      { id: 6, name: "Next.js", icon: "devicon-nextjs-plain" },
      { id: 7, name: "Tailwind CSS", icon: "devicon-tailwindcss-plain" },
      { id: 8, name: "Bootstrap", icon: "devicon-bootstrap-plain" },
      { id: 9, name: "Sass", icon: "devicon-sass-original" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { id: 10, name: "Node.js", icon: "devicon-nodejs-plain-wordmark" },
      { id: 11, name: "Express.js", icon: "devicon-express-original" },
      { id: 12, name: "REST APIs", icon: "devicon-fastapi-plain" },
      { id: 13, name: "Socket.IO", icon: "devicon-socketio-original" },
    ],
  },
  {
    name: "Databases",
    skills: [
      { id: 14, name: "SQL", icon: "devicon-azuresqldatabase-plain" },
      { id: 15, name: "MySQL", icon: "devicon-mysql-plain" },
      { id: 16, name: "PostgreSQL", icon: "devicon-postgresql-plain" },
      { id: 17, name: "MongoDB", icon: "devicon-mongodb-plain" },
    ],
  },
  {
    name: "Tools & Platforms",
    skills: [
      { id: 18, name: "VS Code", icon: "devicon-vscode-plain" },
      { id: 19, name: "Git", icon: "devicon-git-plain" },
      { id: 20, name: "GitHub", icon: "devicon-github-original" },
      { id: 21, name: "NPM", icon: "devicon-npm-original-wordmark" },
      { id: 22, name: "PNPM", icon: "devicon-pnpm-plain" },
      { id: 23, name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark" },
      { id: 24, name: "Vercel", icon: "devicon-vercel-original" },
      { id: 25, name: "Figma", icon: "devicon-figma-plain" },
      { id: 26, name: "Canva", icon: "devicon-canva-original" },
    ],
  },
  {
    name: "Programming Languages",
    skills: [
      { id: 27, name: "C", icon: "devicon-c-original" },
      { id: 28, name: "C++", icon: "devicon-cplusplus-plain" },
      { id: 29, name: "Java", icon: "devicon-java-plain" },
      { id: 30, name: "Python", icon: "devicon-python-plain" },
    ],
  },
  {
    name: "Other / Concepts",
    skills: [
      { id: 31, name: "OOP", icon: "devicon-java-plain" },
      { id: 32, name: "Data Structures", icon: "devicon-dataspell-plain" },
      { id: 33, name: "Algorithms", icon: "devicon-thealgorithms-plain" },
    ],
  },
];

export interface Service {
  id: number;
  name: string;
  icon: string;
  description: string;
}

export const services: Service[] = [
  { id: 1, name: "Web Development", icon: "fa-solid fa-code", description: "Build responsive and dynamic websites using modern technologies." },
  { id: 2, name: "UI/UX Design", icon: "fa-solid fa-pencil-ruler", description: "Design intuitive user interfaces and user experiences." },
  { id: 3, name: "Database Management", icon: "fa-solid fa-database", description: "Design and manage efficient databases for scalable applications." },
  { id: 4, name: "App Integration", icon: "fa-solid fa-mobile-screen-button", description: "Integrate applications with third-party services and APIs." },
  { id: 5, name: "Backend APIs", icon: "fa-solid fa-server", description: "Develop robust backend services and APIs." },
  { id: 6, name: "Consulting", icon: "fa-solid fa-lightbulb", description: "Provide guidance on software architecture and technology strategy." },
];

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
  tech: string[];
}

// made-up projects: this site is a demo, see components/ProjectNotice
export const projects: Project[] = [
  {
    id: 1,
    title: "Demo Shop",
    description:
      "A made-up online store used to fill this card. Visitors would browse products by category, add them to a cart and check out in a few steps. The text only shows how a project description looks here.",
    image: "/projects/demo-shop.webp",
    link: "#",
    tech: ["devicon-nextjs-plain", "devicon-mongodb-plain", "devicon-css3-plain"]
  },
  {
    id: 2,
    title: "Demo Blog",
    description:
      "A made-up blog used to fill this card. Writers would draft posts, add cover images and publish them, while readers search by topic. The text only shows how a project description looks here.",
    image: "/projects/demo-blog.webp",
    link: "#",
    tech: ["devicon-react-original", "devicon-css3-plain"]
  },
  {
    id: 3,
    title: "Demo Dashboard",
    description:
      "A made-up dashboard used to fill this card. A team would follow its numbers through cards and charts that update during the day. The text only shows how a project description looks here.",
    image: "/projects/demo-dashboard.webp",
    link: "#",
    tech: ["devicon-nextjs-plain", "devicon-postgresql-plain", "devicon-css3-plain"]
  }
];
