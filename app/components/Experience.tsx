"use client";
import { useState } from "react";
import { experiences } from "../data";

export default function Experience() {
  const [active, setActive] = useState(0);
  const exp = experiences[active];

  return (
    <section id="experience" className="py-24 px-6 lg:px-24 xl:px-40">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-heading mb-12">
          <span className="mono text-teal-accent text-xl mr-2">02.</span>
          Where I&apos;ve Worked
        </h2>

        <div className="flex flex-col md:flex-row gap-0">
          {/* Tabs */}
          <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l-2 border-[#1e2d45] min-w-max">
            {experiences.map((e, i) => (
              <button
                key={e.company}
                onClick={() => setActive(i)}
                className={`experience-tab ${active === i ? "active" : ""}`}
              >
                {e.company}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 md:pl-10 pt-8 md:pt-0">
            <div key={active}>
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <h3 className="font-display font-semibold text-xl text-slate-white">{exp.role}</h3>
                <a
                  href={exp.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-teal-accent hover:underline font-semibold"
                >
                  @ {exp.company}
                </a>
              </div>
              <p className="mono text-xs text-slate-text mb-6 tracking-wider">{exp.period}</p>

              <ul className="space-y-3 mb-6">
                {exp.description.map((point, i) => (
                  <li key={i} className="flex gap-3 text-slate-text leading-relaxed">
                    <span className="text-teal-accent mt-1 flex-shrink-0">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
