"use client";
import { skills } from "../data";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 lg:px-24 xl:px-40">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-heading mb-12">
          <span className="mono text-teal-accent text-xl mr-2">01.</span>
          About Me
        </h2>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-3 space-y-5 text-slate-text leading-relaxed">
            <p>
              I'm a software engineer specializing in building scalable, high-performance web applications.
              With a passion for clean architecture and elegant code, I create products that live at the
              intersection of thoughtful engineering and exceptional user experience.
            </p>
            <p>
              Currently, I'm a Senior Engineer at{" "}
              <strong className="text-slate-bright font-semibold">Stripe</strong>, where I work on
              developer tooling and payment infrastructure that powers millions of businesses worldwide.
              I'm particularly focused on building systems that are both powerful and a delight to use.
            </p>
            <p>
              I've had the privilege of working across fast-paced startups and large-scale platforms —
              including{" "}
              <strong className="text-slate-bright">Vercel</strong>,{" "}
              <strong className="text-slate-bright">Shopify</strong>, and consulting independently for
              clients ranging from fintech to e-commerce.
            </p>
            <p>
              Outside of code, I enjoy hiking, contributing to open-source, and exploring the local
              coffee scene. Always open to interesting challenges and conversations.
            </p>

            <div className="pt-4">
              <p className="mono text-teal-accent text-xs mb-4 tracking-wider">// technologies I work with</p>
              <ul className="grid grid-cols-2 gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 mono text-sm text-slate-light">
                    <span className="text-teal-accent text-xs">▹</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2 flex justify-center">
            <div className="relative group">
              {/* Avatar placeholder */}
              <div className="w-64 h-64 rounded bg-[#0d1528] border border-[#1e2d45] flex items-center justify-center relative z-10 overflow-hidden">
                {/* Abstract avatar */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-teal-400/20 to-teal-600/10 border border-teal-accent/20 flex items-center justify-center">
                    <span className="font-display text-5xl font-bold text-teal-accent/60">AR</span>
                  </div>
                </div>
                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: "linear-gradient(rgba(100,255,218,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(100,255,218,0.3) 1px, transparent 1px)",
                  backgroundSize: "20px 20px"
                }} />
              </div>
              {/* Offset border */}
              <div className="absolute top-4 left-4 w-64 h-64 rounded border-2 border-teal-accent/30 -z-0 transition-all duration-300 group-hover:top-3 group-hover:left-3" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
