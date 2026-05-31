"use client";
import { personalInfo } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 lg:px-24 xl:px-40 text-center">
      <div className="max-w-2xl mx-auto">
        <p className="mono text-teal-accent text-sm mb-4 tracking-wider">04. What&apos;s Next?</p>
        <h2 className="font-display font-bold text-5xl text-slate-white mb-6">Get In Touch</h2>
        <p className="text-slate-text text-lg leading-relaxed mb-12">
          I&apos;m currently open to new opportunities. Whether you have a question, a project idea,
          or just want to say hello — my inbox is always open. I&apos;ll do my best to get back to you!
        </p>
        <a
          href={`mailto:${personalInfo.email}`}
          className="inline-flex items-center gap-3 border border-teal-accent text-teal-accent px-10 py-5 rounded font-mono text-sm hover:bg-teal-muted transition-all duration-200 group"
        >
          Say Hello
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </a>
      </div>
    </section>
  );
}
