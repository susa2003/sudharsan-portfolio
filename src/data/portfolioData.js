/**
 * portfolioData.js
 * ----------------------------------------------------------------------------
 * Single source of truth for all verified portfolio content.
 */

import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiExternalLink,
  FiCpu,
} from "react-icons/fi";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiFlask,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiScikitlearn,
  SiOllama,
  SiGit,
  SiGithub,
  SiLinux,
  SiDocker,
  SiVercel,
} from "react-icons/si";
import { FaJava, FaTree } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

import profileWebp from "../assets/images/profile.webp";
import profilePng from "../assets/images/profile.png";

export const owner = {
  name: "Sudharsan K.",
  shortName: "Sudharsan",
  initials: "SK",
  headline: "Full Stack Developer | AI Application Developer",
  tagline:
    "I build practical web applications and AI-powered solutions using modern technologies. I enjoy developing user-focused products, exploring new technologies, and solving real-world problems through software.",
  location: "Tamil Nadu, India",
  email: "ksudharsan233@gmail.com",
  resumeUrl: "/resume.pdf",
  profileWebp,
  profileImage: profilePng,
  statusLabel: "B.Tech IT '27 · Open to Software Developer Roles",
  education: {
    degree: "B.Tech Information Technology",
    college: "University College of Engineering, Villupuram",
    period: "2023 – 2027",
    graduationYear: 2027,
    cgpa: 8.05,
  },
};

export const socialLinks = [
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/susa2003",
    href: "https://github.com/susa2003",
    icon: FiGithub,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/sudharsan-k-60861122a",
    href: "https://www.linkedin.com/in/sudharsan-k-60861122a/",
    icon: FiLinkedin,
  },
  {
    id: "email",
    label: "Email",
    handle: "ksudharsan233@gmail.com",
    href: "mailto:ksudharsan233@gmail.com",
    icon: FiMail,
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

/* --------------------------------------------------------------------------
   SKILLS — grouped by category, without arbitrary proficiency bars
   -------------------------------------------------------------------------- */
export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Responsive interfaces built with clean semantic markup and modern UI state.",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "REST APIs, server-side logic, and application workflows across Node.js, Python, and Java.",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#F1F5F9" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Java", icon: FaJava, color: "#F89820" },
      { name: "Flask", icon: SiFlask, color: "#E2E8F0" },
    ],
  },
  {
    id: "database",
    title: "Database",
    description: "Relational and document schemas for web applications and data-driven workflows.",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    description: "Practical ML classification models, RAG pipelines, and local LLM integrations.",
    skills: [
      { name: "Machine Learning", icon: SiScikitlearn, color: "#F7931E" },
      { name: "Random Forest", icon: FaTree, color: "#10E88F" },
      { name: "AI Application Development", icon: FiCpu, color: "#00D9FF" },
      { name: "Ollama / Local LLM", icon: SiOllama, color: "#E2E8F0" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description: "Daily version control, containerization, and deployment tooling.",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#F1F5F9" },
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Vercel", icon: SiVercel, color: "#F1F5F9" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
    ],
  },
];

/* --------------------------------------------------------------------------
   EXPERIENCE — verified internships and responsibilities
   -------------------------------------------------------------------------- */
export const experience = [
  {
    id: "thiranax",
    company: "Thiranax",
    role: "Full Stack Development Intern",
    period: "2026",
    type: "Remote Internship",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Git"],
    credentialUrl:
      "https://drive.google.com/file/d/17Ojq5_bZfslnDRobF8l6YSU5QxpEssyq/view?usp=sharing",
    description:
      "Worked on full-stack web application development, building end-to-end features across frontend interfaces, backend REST APIs, database persistence, and GitHub workflows.",
    highlights: [
      "Built full-stack web applications including Portfolio CMS, E-Commerce Website, Blog Website, and Task Management System.",
      "Implemented frontend-backend API integration and database models for user-facing workflows.",
      "Used Git and GitHub for structured version control across multiple project repositories.",
    ],
  },
  {
    id: "lumina",
    company: "Lumina Datamatics",
    role: "Data Mining Intern",
    period: "2026",
    type: "Internship",
    stack: ["Data Mining", "Data Processing", "Data Accuracy"],
    credentialUrl:
      "https://drive.google.com/file/d/1oPmVU1jOQq5PzAkozGYr0soEd7EYshKj/view?usp=sharing",
    description:
      "Completed an internship focused on data mining concepts, structured data processing workflows, and maintaining precision across data-oriented tasks.",
    highlights: [
      "Gained practical exposure to core data mining concepts and structured data processing workflows.",
      "Developed attention to detail and consistency while handling data accuracy requirements.",
    ],
  },
  {
    id: "ifp",
    company: "French Institute of Pondicherry (IFP)",
    role: "Web Development Intern",
    period: "2025",
    type: "Internship",
    stack: ["Wagtail CMS", "Django", "PostgreSQL"],
    credentialUrl:
      "https://drive.google.com/file/d/16ky4NOFSFoqG9lrLgYALtuoVPwn0Qs8d/view?usp=sharing",
    description:
      "Maintained and improved the organization's web platform using Wagtail CMS, Django, and PostgreSQL, focusing on content structure and search reliability.",
    highlights: [
      "Maintained and updated website features within Wagtail CMS and Django.",
      "Enhanced CMS content fields to align with evolving organizational publishing requirements.",
      "Investigated and improved PostgreSQL-backed search behavior to reduce inaccurate search results.",
    ],
  },
];

/* --------------------------------------------------------------------------
   PROJECTS — curated & verified from github.com/susa2003 repositories
   -------------------------------------------------------------------------- */
export const projects = [
  {
    id: "portfolio-cms",
    title: "Portfolio CMS",
    category: "Full Stack",
    description:
      "A content management system enabling developers to create, edit, and organize portfolio projects and profile sections through an admin dashboard.",
    problem:
      "Updating a static portfolio required editing source code and redeploying for every minor project or bio update.",
    solution:
      "Built a decoupled React + Express + MongoDB CMS with JWT admin authentication, Cloudinary media uploads, and REST endpoints.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/susa2003/portfolio-cms",
    liveUrl: "https://portfolio-cms-delta-two.vercel.app",
    image: "/projects/portfolio-cms.png",
    featured: true,
  },
  {
    id: "codesentinel-ai",
    title: "CodeSentinel AI",
    category: "AI & ML",
    description:
      "An AI-assisted code review and static analysis platform that inspects uploaded repositories or source files for bugs, security risks, and cross-file dependency issues.",
    problem:
      "Manual code reviews miss subtle security patterns, cross-module breaks, and unsafe constructs across multi-file projects.",
    solution:
      "Combined deterministic Python AST, Ruff, Bandit, and polyglot pattern engines with ZipSlip-safe ingestion and line-verified LLM findings.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "SQLite", "Docker"],
    githubUrl: "https://github.com/susa2003/CodeSentinel-AI",
    image: "/projects/codesentinel-ai.svg",
    featured: false,
  },
  {
    id: "citewise-ai",
    title: "CiteWise AI",
    category: "AI & ML",
    description:
      "An evidence-first research paper workspace designed to extract academic PDFs page by page and ground retrieval answers in exact source citations.",
    problem:
      "Generic document Q&A tools often blur model-generated assumptions with what a research paper actually states.",
    solution:
      "Built page-level PDF extraction with pdfplumber, BM25 and optional ChromaDB retrieval, and explicit provenance tracking with PDF/DOCX export.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "SQLAlchemy", "ChromaDB"],
    githubUrl: "https://github.com/susa2003/CiteWise",
    image: "/projects/citewise-ai.svg",
    featured: false,
  },
  {
    id: "greenair-ai",
    title: "GreenAir AI",
    category: "AI & ML",
    description:
      "An environmental analytics and machine learning platform for exploring air-quality trends, classifying pollutant severity, and generating AI-assisted insights.",
    problem:
      "Raw pollutant readings across multiple gases and particulates are hard for everyday users to interpret quickly.",
    solution:
      "Trained a Scikit-learn classification pipeline across 6 pollutants (PM2.5, PM10, NO2, CO, SO2, O3) paired with an interactive Recharts dashboard and AI assistant.",
    tech: ["React", "TypeScript", "Python", "FastAPI", "Machine Learning", "SQLite"],
    githubUrl: "https://github.com/susa2003/GreenAir-AI",
    image: "/projects/greenair-ai.svg",
    featured: false,
  },
  {
    id: "ai-hr-recruitment-agent",
    title: "AI HR Recruitment Agent",
    category: "AI & ML",
    description:
      "An AI-assisted recruitment workspace for resume screening, job-role matching, interview question generation, and RAG-powered knowledge base Q&A.",
    problem:
      "Screening resumes manually and tailoring technical interview questions against role requirements is repetitive and time-consuming.",
    solution:
      "Built a FastAPI + React application integrating Retrieval-Augmented Generation (RAG) and ChromaDB to match resumes and generate role-relevant interview questions.",
    tech: ["React", "Tailwind CSS", "Python", "FastAPI", "RAG", "ChromaDB"],
    githubUrl: "https://github.com/susa2003/AI-HR-Recruitment-Agent",
    image: "/projects/ai-hr-agent.svg",
    featured: false,
  },
  {
    id: "task-management",
    title: "Task Management System",
    category: "Full Stack",
    description:
      "A full-stack MERN task management application enabling authenticated users to create, edit, filter, and track tasks across pending and completed states.",
    problem:
      "Managing daily engineering tasks across scattered notes makes progress tracking and prioritization difficult.",
    solution:
      "Implemented JWT-authenticated user accounts, RESTful task CRUD endpoints in Express/MongoDB, and a filterable React + Tailwind interface.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/susa2003/task-manager",
    image: "/projects/task-manager.svg",
    featured: false,
  },
  {
    id: "ecommerce",
    title: "ShopEase — E-Commerce Website",
    category: "Full Stack",
    description:
      "A full-stack MERN e-commerce storefront featuring product browsing, cart persistence, checkout flow, order history, and an admin management view.",
    problem:
      "Small online stores need a cohesive storefront and order management backend without heavy SaaS lock-in.",
    solution:
      "Built a React + Tailwind client backed by Express REST APIs, Mongoose product/order models, and bcrypt/JWT authentication.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/susa2003/E-commerce",
    image: "/projects/ecommerce.svg",
    featured: false,
  },
  {
    id: "blog-website",
    title: "KnowWell — Blog Website",
    category: "Full Stack",
    description:
      "A full-stack blogging and publishing platform where writers publish posts, manage content behind protected routes, and readers engage via comments.",
    problem:
      "Independent writers need a clean, distraction-free platform with full ownership of posts, authentication, and discussions.",
    solution:
      "Developed a MERN publishing application with React Context authentication, protected authoring routes, and comment endpoints in MongoDB.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/susa2003/blog",
    image: "/projects/blog-website.svg",
    featured: false,
  },
];

/* --------------------------------------------------------------------------
   CERTIFICATES — verified internships & completed credentials
   -------------------------------------------------------------------------- */
export const certificates = [
  {
    id: "cert-ifp",
    title: "Wagtail CMS Internship Certificate",
    issuer: "French Institute of Pondicherry (IFP)",
    date: "2025",
    credentialUrl:
      "https://drive.google.com/file/d/16ky4NOFSFoqG9lrLgYALtuoVPwn0Qs8d/view?usp=sharing",
  },
  {
    id: "cert-thiranax",
    title: "Full Stack Development Internship",
    issuer: "Thiranax",
    date: "2026",
    credentialUrl:
      "https://drive.google.com/file/d/17Ojq5_bZfslnDRobF8l6YSU5QxpEssyq/view?usp=sharing",
  },
  {
    id: "cert-lumina",
    title: "Data Mining Internship",
    issuer: "Lumina Datamatics",
    date: "2026",
    credentialUrl:
      "https://drive.google.com/file/d/1oPmVU1jOQq5PzAkozGYr0soEd7EYshKj/view?usp=sharing",
  },
  {
    id: "cert-novitech",
    title: "30 Days MasterClass in Artificial Intelligence",
    issuer: "NoviTech R&D Private Limited",
    date: "June 22 – July 25, 2026",
    credentialUrl:
      "https://drive.google.com/file/d/1aS7areHw5I__VoJfI0XA9XDhndCtCcyc/view?usp=drive_link",
  },
  {
    id: "cert-ibm",
    title: "Getting Started with Artificial Intelligence",
    issuer: "IBM SkillsBuild",
    date: "July 23, 2026",
    credentialUrl:
      "https://drive.google.com/file/d/1Yf0D1qDCPx_xa3ICJ2oYoT439TVB57sJ/view?usp=drive_link",
    verificationUrl:
      "https://www.credly.com/badges/9aae90b2-457d-49d5-9fe1-9a228736e1b3",
  },
  {
    id: "cert-naan-mudhalvan",
    title: "Cloud Engineering",
    issuer: "Naan Mudhalvan",
    date: "Completed",
    credentialUrl:
      "https://drive.google.com/file/d/140gZ-GsNp3OW9h8uJ9FVJZA81IwHEvng/view?usp=drive_link",
  },
];

/* --------------------------------------------------------------------------
   VERIFIED METRICS — dynamically derived or directly verified from resume/data
   -------------------------------------------------------------------------- */
export const heroStats = [
  { id: "projects", value: projects.length, suffix: "", label: "Selected Projects" },
  { id: "internships", value: experience.length, suffix: "", label: "Internships" },
  {
    id: "graduation",
    value: owner.education.graduationYear,
    suffix: "",
    label: "B.Tech IT Grad",
  },
];

export const aboutCounters = [
  { id: "projects", value: projects.length, suffix: "", label: "Verified Projects" },
  { id: "internships", value: experience.length, suffix: "", label: "Internships Completed" },
  { id: "certificates", value: certificates.length, suffix: "", label: "Verified Certificates" },
  {
    id: "cgpa",
    value: owner.education.cgpa,
    decimals: 2,
    suffix: "/10",
    label: "B.Tech IT CGPA",
  },
];

export const externalLinkIcon = FiExternalLink;
