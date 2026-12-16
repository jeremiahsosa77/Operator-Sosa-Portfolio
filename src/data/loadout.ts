import {
  GraduationCap,
  Shield,
  Users,
  Braces,
  Watch,
  BriefcaseBusiness,
  CircuitBoard,
  Footprints,
} from "lucide-react";
import { profile } from "./profile";
import { projects } from "./projects";
export const modules = [
  {
    part: "Helmet",
    topic: "Education",
    id: "helmet",
    Icon: GraduationCap,
    x: 43,
    y: 7.5,
    zoom: 2.7,
    body:
      "I’m studying Computer Engineering at " +
      profile.university +
      ". My work connects software development, machine learning and the hardware that runs them.",
    tags: ["UTSA", profile.degree],
    href: "/service-record",
    action: "Open service record",
  },
  {
    part: "Core armor",
    topic: "Profile",
    id: "chest",
    Icon: Shield,
    x: 44,
    y: 23,
    zoom: 2.1,
    body: "I’m Jeremiah, a software engineer. I like turning complex data into decisions people can act on, whether they’re comparing apartments or watching a cold front approach the coast.",
    tags: ["Full stack", "Applied AI"],
    href: "/service-record",
    action: "Read my profile",
  },
  {
    part: "Shoulders",
    topic: "Experience",
    id: "shoulder",
    Icon: Users,
    x: 64,
    y: 18,
    zoom: 2.35,
    body: "I’ve worked with a five-person team at Less2Close, collaborated with coastal researchers and led the ColorStack chapter at Texas A&M University–Corpus Christi.",
    tags: ["Engineering", "Leadership"],
    href: "/service-record#experience",
    action: "View experience",
  },
  {
    part: "Gauntlets",
    topic: "Projects",
    id: "gauntlet",
    Icon: Braces,
    x: 27,
    y: 43,
    zoom: 2.45,
    body: "My work spans environmental forecasting, AI agents and tools for everyday planning. In Semaphore, I helped preserve multiple model predictions for each hour so researchers could compare forecasts.",
    tags: projects.slice(0, 3).map((p) => p.name),
    href: "/projects",
    action: "Explore projects",
  },
  {
    part: "Wrist device",
    topic: "Current focus",
    id: "wrist",
    Icon: Watch,
    x: 70.6,
    y: 41.6,
    zoom: 1.88,
    body: "Alongside my degree, I’m exploring ways to make AI applications more dependable. In Playlist Agent, I check song matches against Spotify before a playlist can be published.",
    tags: ["Model evaluation", "Testing"],
    href: "/mission-log",
    action: "Open mission log",
  },
  {
    part: "Utility belt",
    topic: "Tools & stack",
    id: "backpack",
    Icon: BriefcaseBusiness,
    x: 49,
    y: 37,
    zoom: 2.35,
    body: "I use TypeScript and React for interfaces, Python for model pipelines and APIs, and PostgreSQL for persistent data. The tools change with the project.",
    tags: ["Next.js", "Python", "PostgreSQL"],
    href: "/systems",
    action: "Browse systems",
  },
  {
    part: "Rear loadout",
    topic: "Specializations",
    id: "rear-loadout",
    Icon: CircuitBoard,
    x: 70,
    y: 12.5,
    zoom: 2.05,
    body: "My focus is the path from model output to a useful interface. For coastal forecasting, that meant storing sets of predictions and showing their spread in the Flare dashboard.",
    tags: ["Data pipelines", "Visualization"],
    href: "/projects/semaphore",
    action: "Read the case study",
  },
  {
    part: "Boots",
    topic: "Athletics",
    id: "boots",
    Icon: Footprints,
    x: 62,
    y: 91,
    zoom: 2.15,
    body: "My high school football team reached the Texas state semifinals. Team training shaped how I approach engineering, from showing up for practice to reviewing what went wrong together.",
    tags: ["Football", "Teamwork"],
    href: "/projects/life-os",
    action: "Explore my training log app",
  },
] as const;
export type Module = (typeof modules)[number];
export type SceneState =
  "idle" | "return-to-overview" | `${Module["id"]}-inspection`;
export function camera(selected: Module | null) {
  if (!selected) return { view: "front", x: 50, y: 50, zoom: 1 };
  if (selected.id === "rear-loadout")
    return { view: "rear", x: 44, y: 23, zoom: selected.zoom };
  if (selected.id === "wrist")
    return { view: "wrist", x: 54, y: 30, zoom: selected.zoom };
  return { view: "front", x: selected.x, y: selected.y, zoom: selected.zoom };
}
