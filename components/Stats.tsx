const stats = [
  { value: '0.98', label: 'AUC-ROC Score', desc: 'Churn classification model' },
  { value: '3', label: 'AI Projects', desc: 'LLMs · Vision · Multi-agent' },
  { value: 'AWS', label: 'Certified', desc: 'Cloud Practitioner' },
  { value: 'MSc', label: 'Artificial Intelligence', desc: 'University of East London' },
];

export default function Stats() {
  return (
    <div className="bg-[#0d0d0d] border-y border-[#1f1f1f] py-10 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(({ value, label, desc }) => (
          <div key={label} className="text-center">
            <p className="text-3xl font-bold text-[#10b981] mb-1">{value}</p>
            <p className="text-[#f5f5f5] text-sm font-medium">{label}</p>
            <p className="text-[#555] text-xs mt-0.5">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
