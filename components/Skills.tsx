import AnimateIn from './AnimateIn';

const skillGroups = [
  {
    label: 'Languages',
    skills: ['Python', 'Java', 'C', 'Bash'],
  },
  {
    label: 'Frameworks & Libraries',
    skills: ['PyTorch', 'Flask', 'Scikit-learn', 'Pandas', 'Hugging Face', 'Streamlit', 'YOLO'],
  },
  {
    label: 'Cloud & Infrastructure',
    skills: ['AWS (Cloud Practitioner)', 'Linux'],
  },
  {
    label: 'AI / ML',
    skills: ['NLP', 'LLM Fine-tuning', 'RAG', 'Computer Vision', 'SMOTE', 'SHAP'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#0d0d0d]">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <h2 className="text-2xl font-bold text-[#f5f5f5] mb-12">
            Technical <span className="text-[#10b981]">Skills</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {skillGroups.map(({ label, skills }) => (
              <div
                key={label}
                className="bg-[#111] border border-[#222] rounded-xl p-6 hover:border-[#10b981]/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.06)] transition-all duration-300"
              >
                <h3 className="text-xs font-medium text-[#10b981] uppercase tracking-widest mb-4">
                  {label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-sm text-[#a3a3a3] bg-[#1a1a1a] border border-[#2a2a2a] rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
