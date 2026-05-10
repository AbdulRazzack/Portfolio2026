import AnimateIn from './AnimateIn';

const education = [
  {
    institution: 'University of East London',
    location: 'London, England',
    degree: 'MSc in Artificial Intelligence',
    period: 'Graduating May 2026',
    thesis: 'Fine-tuning a Large Language Model for Supplementary Mental Health Support',
  },
  {
    institution: 'Swami Vivekananda Institute of Technology',
    location: 'Hyderabad, India',
    degree: 'BSc Computer Science — AI & Machine Learning',
    period: 'Aug 2020 – Jun 2024',
    thesis: 'Image2Code — YOLO-Powered HTML/CSS Code Generator',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <h2 className="text-2xl font-bold text-[#f5f5f5] mb-12">
            <span className="text-[#10b981]">Education</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="bg-[#111] border border-[#222] rounded-xl p-6 hover:border-[#10b981]/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.06)] transition-all duration-300"
              >
                <p className="text-xs text-[#10b981] uppercase tracking-widest font-medium mb-2">
                  {edu.period}
                </p>
                <h3 className="text-[#f5f5f5] font-semibold text-lg leading-snug mb-1">
                  {edu.degree}
                </h3>
                <p className="text-[#a3a3a3] text-sm mb-0.5">{edu.institution}</p>
                <p className="text-[#555] text-sm mb-5">{edu.location}</p>
                <div className="border-t border-[#222] pt-4">
                  <p className="text-xs text-[#555] uppercase tracking-wide mb-1">Thesis</p>
                  <p className="text-[#a3a3a3] text-sm italic">{edu.thesis}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
