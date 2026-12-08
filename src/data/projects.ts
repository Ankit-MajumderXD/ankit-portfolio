// Covers chosen by Ankit from his asset library (optimised WebP copies).
import astrotrackImg from "../assets/projects/astro-cover.webp";
import mirofishImg from "../assets/projects/mirofish-cover.webp";
import choraImg from "../assets/projects/chora-cover.webp";
import fidusImg from "../assets/projects/fidus-cover.webp";
// Campus Fish: the team's own hackathon poster.
import campusfishImg from "../assets/projects/campusfish-cover.webp";
// Pehchaan: Ankit's hackathon poster (Ankit Assets/Pehchaan-Poster.png).
import pehchaanImg from "../assets/projects/pehchaan-cover.webp";

export const projects = [
  {
    id: "chora",
    title: "Chõra",
    image: choraImg,
    description:
      "AI-assisted predictive command platform for deep-space exploration, underwater operations, offshore infrastructure, and autonomous robotics.",
    status: "Concept",
    tech: ["AI", "Predictive Intelligence", "Telemetry", "Research"],
  },

  {
    id: "astro-rescue-ai",
    title: "Astro Rescue AI",
    image: astrotrackImg,
    description:
      "AI-powered satellite rescue platform that predicts safe landing and rescue zones using computer vision and machine learning.",
    status: "In Development",
    tech: ["React", "TypeScript", "Python", "AI"],
  },

  {
    id: "miro-fish",
    title: "Miro Fish Assistant",
    image: mirofishImg,
    description:
      "An AI assistant designed to help farmers and students with crop guidance, weather insights, finance, and career support.",
    status: "Research & Prototype",
    tech: ["React", "AI", "Weather API", "LLM"],
  },

  {
    id: "fidus",
    title: "Fidus : Health & Trust",
    image: fidusImg,
    description:
      "AI-powered healthcare platform connecting patients with verified doctors through intelligent recommendations, teleconsultation, appointment scheduling, and personalized healthcare guidance.",
    status: "In Development",
    tech: ["Healthcare", "AI", "Cloud", "Mobile"],
  },

  {
    id: "campus-fish",
    title: "Campus Fish",
    image: campusfishImg,
    description:
      "An AI agent that reads university and college notice pages, understands what each circular means, and alerts students on Telegram when it affects their branch, semester and scheme. 1st place, Swim with TinyFish Hackathon.",
    status: "Hackathon Winner",
    tech: ["TinyFish Agent", "FastAPI", "Next.js", "Ollama LLM"],
  },

  {
    id: "pehchaan",
    title: "Pehchaan",
    image: pehchaanImg,
    description:
      "A scam-safety companion that helps people recognise AI voice-clone and impersonation scams while the call is happening: a live call coach for English, Hindi and Hinglish, a rotating family code to verify callers, and step-by-step help. 2nd in Code and 3rd overall at PromptWars x Quad Bengaluru.",
    status: "Hackathon Award",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Web Speech API"],
  },
];