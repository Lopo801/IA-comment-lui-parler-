
import React from 'react';

interface SummarySectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export const SummarySection: React.FC<SummarySectionProps> = ({ title, icon, children }) => {
  return (
    <section className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 shadow-lg transform hover:scale-[1.02] transition-transform duration-300">
      <h2 className="text-2xl font-bold text-cyan-400 mb-5 flex items-center">
        <span className="mr-3 text-cyan-300">{icon}</span>
        {title}
      </h2>
      <div className="text-slate-300 space-y-2 text-base leading-relaxed">
        {children}
      </div>
    </section>
  );
};
