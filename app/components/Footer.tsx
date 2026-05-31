import { personalInfo } from "../data";

export default function Footer() {
  return (
    <footer className="py-8 text-center">
      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        className="inline-block mono text-xs text-slate-text hover:text-teal-accent transition-colors"
      >
        <p className="mb-1">Designed &amp; Built by {personalInfo.name}</p>
        <p className="text-xs opacity-60">Inspired by Brittany Chiang</p>
      </a>
    </footer>
  );
}
