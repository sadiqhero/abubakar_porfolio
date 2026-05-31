"use client";
import { useState, useEffect } from "react";
import { navItems, personalInfo } from "../data";

export default function Nav() {
  const [activeSection, setActiveSection] = useState("about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navItems.map((n) => n.href.replace("#", ""));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-8 py-5 flex items-center justify-between transition-all duration-300 ${scrolled ? "backdrop-blur-md bg-[rgba(10,15,30,0.85)] border-b border-[#1e2d45]" : ""}`}>
      <a href="#" className="font-display text-xl font-bold text-teal-accent tracking-tight hover:opacity-80 transition-opacity">
        <span className="mono text-sm text-slate-text mr-1">&lt;</span>
        AR
        <span className="mono text-sm text-slate-text ml-1">/&gt;</span>
      </a>

      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`nav-link ${activeSection === item.href.replace("#", "") ? "active" : ""}`}
            data-number={item.number + "."}
          >
            {item.label}
          </a>
        ))}
        <a
          href={personalInfo.resumeUrl}
          className="border border-teal-accent text-teal-accent font-mono text-xs px-4 py-2 rounded hover:bg-teal-muted transition-colors duration-200"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
