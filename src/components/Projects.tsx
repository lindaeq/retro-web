import ProjectCard from "./ProjectCard";
import type { Project } from "./ProjectCard";

const projects: Project[] = [
  {
    title: "fluid audio visualizer",
    links: [
      { label: "try it out", href: "https://fluid-audio-visualizer.vercel.app/" },
      { label: "github", href: "https://github.com/lindaeq/fluid-audio-visualizer" },
    ],
    tech: "webgl2 · glsl · web audio api · vite",
    description:
      "fluid visualizer that reacts to uploaded songs or live microphone input at 60 FPS to render eight dynamic metaballs with custom GLSL shaders",
    image: "project-fluid-audio-visualizer.jpg",
  },
  {
    title: "brighteye",
    links: [
      { label: "devpost", href: "https://devpost.com/software/brighteye" },
      { label: "github", href: "https://github.com/lindaeq/BrightEye" },
    ],
    award: "🏆 WINNER · HACK WESTERN 13",
    tech: "raspberry pi 5 · qnx · arduino · opencv · react · typescript · web serial · flask · node.js · postgresql · gemini api",
    description:
      "medical pre-screening game measuring saccadic intrusions using qnx rtos, rasberry pi, & arduino",
    image: "project-brighteye.jpg",
  },
  {
    title: "grabbit",
    links: [{ label: "github", href: "https://github.com/lindaeq/grabbit" }],
    award: "🏆 OVERALL WINNER · HERHACKS",
    tech: "esp32 · ble · edge impulse · gemini · fastapi · firebase · react · vite",
    description:
      "claw-clip wearable that captures video, gps, & audio evidence upon trigger to help victims of violence obtain justice in court",
    image: "project-grabbit.png",
  },
  {
    title: "codemap",
    links: [{ label: "github", href: "https://github.com/lindaeq/codemap" }],
    tech: "python · fastapi · uvicorn · d3.js · html · css · javascript",
    description: "see how files in a python project connect to eachother",
    image: "project-codemap.png",
  },
  {
    title: "bumpitup",
    links: [
      { label: "devpost", href: "https://devpost.com/software/bump-it-up" },
      { label: "github", href: "https://github.com/lindaeq/BUMPitup" },
    ],
    award: "🏆 OVERALL WINNER · UW WIE HACKS",
    tech: "react 19 · typescript · tailwind css · firebase · node.js · openai api · recharts",
    description:
      "empowering expecting mothers with personalized exercise care plans (mediapipe) and rehabilitation progress monitoring",
    images: ["project-bumpitup-1.jpg", "project-bumpitup-2.png"],
    imageFit: "contain",
  },
  {
    title: "auri",
    links: [{ label: "github", href: "https://github.com/lindaeq/auri" }],
    tech: "figma · react · next.js · typescript · edge impulse · google gemini api · arduino · socket.io",
    description:
      "keeps the deaf safe and aware via wearable that translates sounds into vibration & led flashing",
    image: "project-auri.png",
  },
  {
    title: "digdeep",
    links: [{ label: "github", href: "https://github.com/lindaeq/dig-deep" }],
    tech: "html · css · python · js · sqlite",
    description:
      "Full-stack volleyball performance tracker web app built with Python (Flask, Jinja), SQLite, and JavaScript, featuring a role-based REST API for coaches to manage rosters and track live stats, and more.",
    image: "project-digdeep.png",
  },
];

export default function Projects() {
  return (
    <div className="fc">
      <h1 className="h1">projects</h1>
      <p className="sub">what i&apos;ve been making...</p>
      <div className="proj-grid">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </div>
  );
}
