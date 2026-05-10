import { Mail } from 'lucide-react';
import AnimateIn from './AnimateIn';

const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abdulrazzack/',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/AbdulRazzack',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    label: 'HuggingFace',
    href: 'https://huggingface.co/Zacksaviour',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1.5 6.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-5.3 5a.5.5 0 0 1 .45.72A3.48 3.48 0 0 0 8.5 15.5c0 1.93 1.57 3.5 3.5 3.5s3.5-1.57 3.5-3.5c0-.44-.08-.87-.22-1.27a.5.5 0 0 1 .93-.36c.19.52.29 1.07.29 1.63 0 2.49-2.01 4.5-4.5 4.5s-4.5-2.01-4.5-4.5c0-.57.1-1.12.29-1.63a.5.5 0 0 1 .41-.37z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <AnimateIn>
          <h2 className="text-2xl font-bold text-[#f5f5f5] mb-4">
            Get in <span className="text-[#10b981]">Touch</span>
          </h2>
          <p className="text-[#a3a3a3] mb-10 max-w-md mx-auto leading-relaxed">
            Open to graduate and junior roles in AI, data science, and software development. Feel free to reach out.
          </p>
          <a
            href="mailto:mohammedabdulrazzack4@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#10b981] text-[#0a0a0a] font-semibold rounded-lg hover:bg-[#059669] transition-colors mb-12"
          >
            <Mail size={16} />
            mohammedabdulrazzack4@gmail.com
          </a>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {socials.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#a3a3a3] hover:text-[#10b981] transition-colors text-sm"
              >
                {icon}
                {label}
              </a>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
