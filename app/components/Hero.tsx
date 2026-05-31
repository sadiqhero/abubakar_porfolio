"use client";
import { personalInfo } from "../data";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-6 lg:px-24 xl:px-40 pt-20">
      <div className="max-w-3xl">
        <p className="mono text-teal-accent text-sm mb-5 animate-in delay-1">
          Hi, my name is
        </p>
        <h1 className="font-display font-bold leading-none mb-3 animate-in delay-2" style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", color: "#e6f1ff" }}>
          {personalInfo.name}.
        </h1>
        <h2 className="font-display font-bold leading-none mb-8 animate-in delay-3" style={{ fontSize: "clamp(2rem, 5vw, 4rem)", color: "#8892b0" }}>
          {personalInfo.tagline}
        </h2>
        <p className="text-slate-text text-lg max-w-xl leading-relaxed mb-12 animate-in delay-4">
          {personalInfo.bio}
        </p>
        <div className="flex flex-wrap gap-4 animate-in delay-5">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-transparent border border-teal-accent text-teal-accent px-7 py-4 rounded font-mono text-sm hover:bg-teal-muted transition-all duration-200 group"
          >
            View my work
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-slate-light px-7 py-4 font-mono text-sm hover:text-teal-accent transition-colors"
          >
            Get in touch
          </a>
        </div>

        {/* Floating accent */}
        <div className="absolute top-32 right-12 hidden xl:block opacity-20 pointer-events-none select-none" aria-hidden>
          <div className="mono text-teal-accent text-xs leading-loose">
            {`const engineer = {\n  passion: "building",\n  focus: "scale",\n  loves: "clean code"\n};`}
          </div>
        </div>
      </div>
    </section>
  );
}
