"use client";
import { projects } from "../data";

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const FolderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--teal)" }}>
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const featuredProjects = projects.filter((p) => p.featured);
const otherProjects = projects.filter((p) => !p.featured);

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 lg:px-24 xl:px-40">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-heading mb-16">
          <span className="mono text-teal-accent text-xl mr-2">03.</span>
          Some Things I&apos;ve Built
        </h2>

        {/* Featured Projects */}
        <div className="space-y-24 mb-24">
          {featuredProjects.map((project, i) => (
            <div key={project.title} className={`relative grid lg:grid-cols-12 gap-4 items-center ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}>
              {/* Image placeholder */}
              <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
                <div className="relative group rounded overflow-hidden aspect-video bg-[#0d1528] border border-[#1e2d45] hover:border-teal-accent/30 transition-colors">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="mono text-center opacity-30">
                      <div className="text-teal-accent text-4xl font-bold mb-2">{project.title[0]}</div>
                      <div className="text-xs text-slate-text">{project.title}</div>
                    </div>
                  </div>
                  {/* Code-like grid */}
                  <div className="absolute inset-0 opacity-5" style={{
                    backgroundImage: "linear-gradient(rgba(100,255,218,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(100,255,218,0.5) 1px, transparent 1px)",
                    backgroundSize: "32px 32px"
                  }} />
                  <div className="absolute inset-0 bg-teal-accent/5 group-hover:bg-transparent transition-colors" />
                </div>
              </div>

              {/* Content */}
              <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:[direction:ltr] lg:text-right" : ""} z-10`}>
                <p className="mono text-teal-accent text-xs mb-2 tracking-wider">Featured Project</p>
                <h3 className="font-display font-bold text-2xl text-slate-white mb-4 hover:text-teal-accent transition-colors cursor-pointer">{project.title}</h3>
                <div className="card p-5 mb-4 text-slate-text text-sm leading-relaxed">
                  {project.description}
                </div>
                <div className={`flex flex-wrap gap-2 mb-5 ${i % 2 === 1 ? "lg:justify-end" : ""}`}>
                  {project.tech.map((t) => (
                    <span key={t} className="mono text-xs text-slate-text">{t}</span>
                  ))}
                </div>
                <div className={`flex gap-4 ${i % 2 === 1 ? "lg:justify-end" : ""}`}>
                  <a href={project.github} target="_blank" rel="noreferrer" className="social-icon" aria-label="GitHub">
                    <GithubIcon />
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="social-icon" aria-label="Live site">
                      <ExternalLinkIcon />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <h3 className="text-center font-display font-semibold text-slate-white text-xl mb-2">Other Noteworthy Projects</h3>
        <p className="text-center mono text-teal-accent text-xs mb-10">— view the archive —</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherProjects.map((project, i) => (
            <div key={project.title} className="card p-6 flex flex-col relative overflow-hidden group">
              <div className="project-number">{String(i + 1).padStart(2, "0")}</div>
              <div className="flex items-center justify-between mb-6">
                <FolderIcon />
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noreferrer" className="social-icon" aria-label="GitHub">
                    <GithubIcon />
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="social-icon" aria-label="Live">
                      <ExternalLinkIcon />
                    </a>
                  )}
                </div>
              </div>
              <h4 className="font-display font-semibold text-slate-white text-lg mb-3 group-hover:text-teal-accent transition-colors">{project.title}</h4>
              <p className="text-slate-text text-sm leading-relaxed flex-1 mb-6">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                  <span key={t} className="mono text-xs text-slate-text">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
