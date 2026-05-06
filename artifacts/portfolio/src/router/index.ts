import { createRouter, createWebHistory } from "vue-router";
import HomePage from "@/pages/HomePage.vue";
import ProjectsPage from "@/pages/ProjectsPage.vue";
import TechStackPage from "@/pages/TechStackPage.vue";

const base = import.meta.env.BASE_URL;

const router = createRouter({
  history: createWebHistory(base),
  routes: [
    { path: "/", component: HomePage },
    { path: "/projects", component: ProjectsPage },
    { path: "/tech-stack", component: TechStackPage },
  ],
});

export default router;
