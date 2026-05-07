import { Router } from "express";
import mongoose from "mongoose";
import { Profile } from "../models/Profile";
import { TechStack } from "../models/TechStack";
import { Project } from "../models/Project";
import { Experience } from "../models/Experience";

const router = Router();

function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

const STATIC_PROFILE = {
  name: "Your Name",
  location: "City, Country",
  title: "Developer | Engineer | Creator",
  bio: [
    "I'm a full-stack software engineer specializing in building modern web applications. I work with JavaScript, TypeScript, and various frameworks to create scalable solutions.",
    "I've helped startups and companies streamline their processes through software. I'm passionate about building tools that make a real difference.",
    "Lately I've been diving deeper into AI and integrating intelligent features into modern applications.",
  ],
  avatar: "",
  email: "hello@example.com",
  calendarUrl: "#",
  blogUrl: "#",
  badges: [{ label: "Award 2025", color: "blue" }],
};

const STATIC_TECH_STACK = [
  { category: "Frontend", skills: ["JavaScript", "TypeScript", "Vue.js", "React", "Tailwind CSS"], order: 1 },
  { category: "Backend", skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Python"], order: 2 },
  { category: "DevOps & Cloud", skills: ["AWS", "Docker", "Kubernetes", "GitHub Actions"], order: 3 },
];

const STATIC_PROJECTS = [
  {
    _id: "1",
    name: "Project Alpha",
    description: "A modern web application for managing tasks efficiently",
    url: "https://example.com",
    tags: ["Vue", "Node.js", "MongoDB"],
    featured: true,
    order: 1,
  },
  {
    _id: "2",
    name: "Project Beta",
    description: "An e-learning platform for developers",
    url: "https://example.com",
    tags: ["React", "Express", "PostgreSQL"],
    featured: true,
    order: 2,
  },
  {
    _id: "3",
    name: "Project Gamma",
    description: "A real-time collaboration tool for remote teams",
    url: "https://example.com",
    tags: ["Vue", "WebSockets", "Redis"],
    featured: false,
    order: 3,
  },
];

const STATIC_EXPERIENCE = [
  { _id: "1", company: "Tech Company", role: "Senior Full-Stack Developer", year: 2025, current: true, status: "dot", order: 1 },
  { _id: "2", company: "Startup Inc.", role: "Software Engineering Lead", year: 2024, current: false, status: "square", order: 2 },
  { _id: "3", company: "Agency Co.", role: "Lead Application Developer", year: 2023, current: false, status: "square", order: 3 },
  { _id: "4", company: "Freelance", role: "Software Engineer", year: 2022, current: false, status: "square", order: 4 },
  { _id: "5", company: "First Job Ltd.", role: "Junior Developer", year: 2021, current: false, status: "square", order: 5 },
];

async function seedIfEmpty() {
  const count = await Profile.countDocuments();
  if (count > 0) return;

  await Profile.create(STATIC_PROFILE);
  await TechStack.insertMany(STATIC_TECH_STACK);
  await Project.insertMany(
    STATIC_PROJECTS.map(({ _id: _, ...p }) => p)
  );
  await Experience.insertMany(
    STATIC_EXPERIENCE.map(({ _id: _, ...e }) => e)
  );
}

router.get("/profile", async (req, res): Promise<void> => {
  if (!isMongoConnected()) {
    res.json(STATIC_PROFILE);
    return;
  }
  try {
    await seedIfEmpty();
    const profile = await Profile.findOne().lean();
    if (!profile) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    res.json(profile);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch profile");
    res.json(STATIC_PROFILE);
  }
});

router.get("/techstack", async (req, res): Promise<void> => {
  if (!isMongoConnected()) {
    res.json(STATIC_TECH_STACK);
    return;
  }
  try {
    const techStack = await TechStack.find().sort({ order: 1 }).lean();
    res.json(techStack.length ? techStack : STATIC_TECH_STACK);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch tech stack");
    res.json(STATIC_TECH_STACK);
  }
});

router.get("/projects", async (req, res): Promise<void> => {
  if (!isMongoConnected()) {
    const featured = req.query["featured"];
    const result = featured !== undefined
      ? STATIC_PROJECTS.filter((p) => String(p.featured) === featured)
      : STATIC_PROJECTS;
    res.json(result);
    return;
  }
  try {
    const filter: Record<string, unknown> = {};
    if (req.query["featured"] !== undefined) {
      filter["featured"] = req.query["featured"] === "true";
    }
    const projects = await Project.find(filter).sort({ order: 1 }).lean();
    res.json(projects.length ? projects : STATIC_PROJECTS);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch projects");
    res.json(STATIC_PROJECTS);
  }
});

router.get("/experience", async (req, res): Promise<void> => {
  if (!isMongoConnected()) {
    res.json(STATIC_EXPERIENCE);
    return;
  }
  try {
    const experience = await Experience.find().sort({ order: 1 }).lean();
    res.json(experience.length ? experience : STATIC_EXPERIENCE);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch experience");
    res.json(STATIC_EXPERIENCE);
  }
});

export default router;
