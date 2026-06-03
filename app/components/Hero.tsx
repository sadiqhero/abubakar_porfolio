"use client";
import { personalInfo } from "../data";

export default function Hero() {
  return (
    <section className="h-screen overflow-hidden flex items-start px-6 lg:px-24 xl:px-40 pt-20">
      <div className="max-w-3xl">
        <h1
          className="font-display font-bold leading-none mb-3 animate-in p-0 delay-2"
          style={{ fontSize: "clamp(2.5rem, 7vw, 3rem)", color: "#e6f1ff" }}
        >
          {personalInfo.name}.
        </h1>
        <h2
          className="font-display font-bold mb-8 animate-in delay-3"
          style={{ fontSize: "clamp(2rem, 10vw, 1rem)", color: "#64ffda" }}
        >
          {personalInfo.role}
        </h2>

        <h2
          className="mono text-teal-accent font-display leading-none mb-8 animate-in delay-3"
          style={{ fontSize: "1rem", color: "#8892b0" }}
        >
          {personalInfo.tagline}
        </h2>

        <div className="flex flex-row items-center gap-1">
  <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer"
     className="text-slate-400 hover:text-slate-200 transition-colors duration-200">
    <img src="/git.svg" alt="GitHub" className="w-1 h-1" />
  </a>

  <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer"
     className="text-slate-400 hover:text-slate-200 transition-colors duration-200">
    <img src="/linked.svg" alt="LinkedIn" className="w-8 h-8" />
  </a>

  <a href="https://codepen.io/yourusername" target="_blank" rel="noopener noreferrer"
     className="text-slate-400 hover:text-slate-200 transition-colors duration-200">
    <img src="/codepen.svg" alt="CodePen" className="w-8 h-8" />
  </a>

  <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer"
     className="text-slate-400 hover:text-slate-200 transition-colors duration-200">
    <img src="/insta.svg" alt="Instagram" className="w-8 h-8" />
  </a>

  <a href="https://goodreads.com/yourusername" target="_blank" rel="noopener noreferrer"
     className="text-slate-400 hover:text-slate-200 transition-colors duration-200">
    <img src="/google.svg" alt="Goodreads" className="w-1 h-1" />
  </a>
</div>
      </div>
      

    </section>
  );
}
