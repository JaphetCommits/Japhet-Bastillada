import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export interface Profile {
  name: string;
  location: string;
  title: string;
  bio: string[];
  avatar: string;
  email: string;
  calendarUrl: string;
  blogUrl: string;
  badges: { label: string; color: string }[];
}

export interface TechCategory {
  category: string;
  skills: string[];
}

export interface Project {
  _id: string;
  name: string;
  description: string;
  url: string;
  tags: string[];
  featured: boolean;
}

export interface Experience {
  _id: string;
  company: string;
  role: string;
  year: number;
  current: boolean;
  status: "square" | "dot";
}

export const fetchProfile = () => api.get<Profile>("/portfolio/profile").then((r) => r.data);
export const fetchTechStack = () => api.get<TechCategory[]>("/portfolio/techstack").then((r) => r.data);
export const fetchProjects = (featured?: boolean) =>
  api.get<Project[]>("/portfolio/projects", { params: featured !== undefined ? { featured } : {} }).then((r) => r.data);
export const fetchExperience = () => api.get<Experience[]>("/portfolio/experience").then((r) => r.data);
