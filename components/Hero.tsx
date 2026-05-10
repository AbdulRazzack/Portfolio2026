import { ArrowDown, Download } from 'lucide-react';
import TypewriterText from './TypewriterText';

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden">
      {/* Radial emerald glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(16,185,129,0.12),transparent)] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto">
        <p className="text-[#10b981] text-xs font-medium tracking-widest uppercase mb-3">
          AI &amp; Machine Learning Portfolio
        </p>

        {/* Open to Work badge */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981]">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            Open to Work
          </span>
        </div>

        {/* Gradient name */}
        <h1 className="text-4xl sm:text-6xl font-bold mb-4 leading-tight bg-gradient-to-br from-[#ffffff] via-[#e5e5e5] to-[#10b981] bg-clip-text text-transparent">
          Abdul Razzack Mohammed
        </h1>

        {/* Typewriter subtitle */}
        <div className="mb-6 h-8 flex items-center justify-center">
          <TypewriterText />
        </div>

        <p className="text-[#a3a3a3] max-w-xl mx-auto mb-10 leading-relaxed">
          Driven by a passion for applying AI responsibly to solve real-world problems — from LLM fine-tuning and computer vision to multi-agent systems and data-backed insights.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-6 py-3 bg-[#10b981] text-[#0a0a0a] font-semibold rounded-lg hover:bg-[#059669] transition-colors"
          >
            View Projects
          </a>
          <a
            href="/AbdulRazzack_CV-2.pdf"
            download
            className="flex items-center justify-center gap-2 px-6 py-3 border border-[#2a2a2a] text-[#f5f5f5] rounded-lg hover:border-[#10b981] hover:text-[#10b981] transition-colors"
          >
            <Download size={16} />
            Download CV
          </a>
          <a
            href="https://github.com/AbdulRazzack"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 border border-[#2a2a2a] text-[#f5f5f5] rounded-lg hover:border-[#10b981] hover:text-[#10b981] transition-colors"
          >
            <GitHubIcon />
            GitHub
          </a>
        </div>

        <div className="mt-20">
          <ArrowDown size={20} className="text-[#a3a3a3] mx-auto animate-bounce" />
        </div>
      </div>
    </section>
  );
}
