import { ExternalLink } from 'lucide-react';
import AnimateIn from './AnimateIn';

const projects = [
  {
    title: 'Image2Code',
    subtitle: 'YOLO-Powered HTML/CSS Code Generator',
    description: [
      'Trained a custom YOLO object detection model on a GUI dataset to classify web UI components.',
      'Converted YOLO inference data and bounding box coordinates into absolutely positioned CSS layouts.',
    ],
    tags: ['Flask', 'PyTorch', 'YOLO', 'Python'],
    href: 'https://github.com/AbdulRazzack/Image2code-new',
  },
  {
    title: 'LLM Mental Health Support',
    subtitle: 'Fine-tuning LLaMA-2 for Non-Clinical Support',
    description: [
      'Fine-tuned a LLaMA-2 model on curated datasets for scalable, non-clinical mental health support.',
      'Applied CBT-grounded prompt engineering for empathetic and ethically aligned responses.',
    ],
    tags: ['Python', 'PyTorch', 'Hugging Face', 'NLP'],
    href: 'https://huggingface.co/Zacksaviour/drhoney_final_correctvocab',
  },
  {
    title: 'Agentic AI Delivery Simulation',
    subtitle: 'Multi-Agent System with RAG Dispatch',
    description: [
      'Built a multi-agent simulation orchestrating NLP order processing and inventory management.',
      'Designed a RAG-based dispatch algorithm assigning deliveries by order size and estimated time.',
    ],
    tags: ['Python', 'Streamlit', 'NLP', 'RAG'],
    href: 'https://github.com/AbdulRazzack/automatedDeliverySystem',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#0d0d0d]">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <h2 className="text-2xl font-bold text-[#f5f5f5] mb-12">
            Featured <span className="text-[#10b981]">Projects</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-[#111] border border-[#222] rounded-xl p-6 flex flex-col hover:border-[#10b981]/40 hover:shadow-[0_0_30px_rgba(16,185,129,0.08)] transition-all duration-300"
              >
                {/* Top accent line */}
                <div className="h-px bg-gradient-to-r from-[#10b981]/60 via-[#10b981]/20 to-transparent mb-5" />

                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-[#f5f5f5] font-semibold">{project.title}</h3>
                    <p className="text-[#10b981] text-xs mt-0.5">{project.subtitle}</p>
                  </div>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#555] hover:text-[#10b981] transition-colors shrink-0 ml-2 mt-0.5"
                  >
                    <ExternalLink size={15} />
                  </a>
                </div>
                <ul className="space-y-2 flex-1 mb-5">
                  {project.description.map((point, i) => (
                    <li key={i} className="text-[#a3a3a3] text-sm leading-relaxed flex gap-2">
                      <span className="text-[#10b981] shrink-0 mt-0.5">▸</span>
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs text-[#10b981] bg-[#10b981]/10 border border-[#10b981]/20 rounded"
                    >
                      {tag}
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
