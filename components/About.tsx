import AnimateIn from './AnimateIn';

const achievements = [
  'AUC-ROC of 0.98 on a binary customer churn classification model',
  'Fine-tuned LLaMA-2 for supplementary mental health support using CBT-grounded prompt engineering',
  'Built a YOLO-powered UI screenshot → HTML/CSS code generator (Image2Code)',
  'Designed a multi-agent food delivery simulation with RAG-based NLP order processing',
  'AWS Certified Cloud Practitioner (Amazon Web Services, May 2024)',
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <h2 className="text-2xl font-bold text-[#f5f5f5] mb-12">
            About <span className="text-[#10b981]">Me</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-[#a3a3a3] leading-relaxed">
                I am a driven AI and Machine Learning graduate currently completing an MSc in Artificial Intelligence at the University of East London. I am seeking a graduate or junior role in AI, data science, or software development where I can apply hands-on experience building and fine-tuning machine learning models, designing multi-agent systems, and delivering data-backed insights.
              </p>
              <p className="text-[#a3a3a3] leading-relaxed mt-4">
                I am passionate about applying AI responsibly to solve real-world problems, and I bring that same curiosity to chess, Linux ricing, and learning new languages — English, French, Arabic, Urdu, Hindi, and Telugu.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-medium text-[#10b981] uppercase tracking-widest mb-6">
                Key Achievements
              </h3>
              <ul className="space-y-3">
                {achievements.map((item, i) => (
                  <li key={i} className="flex gap-3 text-[#a3a3a3] text-sm leading-relaxed">
                    <span className="text-[#10b981] mt-0.5 shrink-0">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
