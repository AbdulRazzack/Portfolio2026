'use client';

import { useState, useEffect } from 'react';

const roles = ['AI Engineer', 'ML Engineer', 'Data Scientist', 'AI/ML Graduate'];

export default function TypewriterText() {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');

  useEffect(() => {
    const current = roles[roleIndex];

    if (phase === 'typing') {
      if (displayText.length < current.length) {
        const t = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), 80);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase('deleting'), 1800);
        return () => clearTimeout(t);
      }
    }

    if (phase === 'deleting') {
      if (displayText.length > 0) {
        const t = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 45);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => {
          setRoleIndex((i) => (i + 1) % roles.length);
          setPhase('typing');
        }, 300);
        return () => clearTimeout(t);
      }
    }
  }, [displayText, roleIndex, phase]);

  return (
    <span className="text-xl sm:text-2xl text-[#a3a3a3]">
      {displayText}
      <span className="inline-block w-[2px] h-5 bg-[#10b981] ml-1 animate-pulse align-middle" />
    </span>
  );
}
