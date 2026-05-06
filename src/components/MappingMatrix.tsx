import React from 'react';
import { motion } from 'motion/react';
import { Network, Info, Download, Filter, Target, TrendingUp, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export const MappingMatrix: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-[36px] font-display font-bold text-primary-brand mb-2">LO/PO/NBA Mapping</h2>
          <p className="text-[16px] text-on-surface-variant max-w-2xl leading-relaxed opacity-80">
            Comprehensive correlation matrix establishing relationships between Artificial Neural Network (ANN) practicals, Program Outcomes (PO1-PO12), and key NBA accreditation criteria.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button className="h-10 px-4 rounded border border-outline text-on-surface-variant hover:bg-surface-container-low transition-colors flex items-center gap-2 font-medium text-[14px]">
            <Filter size={18} /> Filter View
          </button>
          <button className="h-10 px-5 rounded bg-primary-brand text-on-primary hover:brightness-110 transition-all flex items-center gap-2 font-bold text-[14px] shadow-md">
            <Download size={18} /> Export NBA Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Compliance Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 border-t-2 border-t-primary-brand shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-[18px] font-display font-bold text-on-surface">Target Compliance</h3>
            <CheckCircle2 size={20} className="text-secondary opacity-30" />
          </div>
          <div className="flex items-end gap-3">
            <span className="text-[36px] font-display font-bold text-primary-brand leading-none">94%</span>
            <span className="text-[12px] font-bold text-on-tertiary-container bg-tertiary-fixed-dim/20 px-2.5 py-1 rounded-full">+2.4% vs prev</span>
          </div>
          <p className="text-[13px] font-mono text-secondary mt-5 pt-5 border-t border-outline-variant">Overall PO attainment threshold met.</p>
        </div>

        {/* Highest Correlation */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 border-t-2 border-t-on-tertiary-container shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-[18px] font-display font-bold text-on-surface">Highest Correlation</h3>
            <TrendingUp size={20} className="text-secondary opacity-30" />
          </div>
          <div className="flex items-end gap-3">
            <span className="text-[36px] font-display font-bold text-on-tertiary-container leading-none">PO3</span>
            <span className="text-[14px] text-secondary mb-1">Design & Dev</span>
          </div>
          <p className="text-[13px] font-mono text-secondary mt-5 pt-5 border-t border-outline-variant">28 instances of Substantial (3) mapping.</p>
        </div>

        {/* Legend */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-center">
          <h3 className="text-[11px] font-bold tracking-widest text-secondary uppercase mb-4">Weighting Key</h3>
          <div className="space-y-3">
            {[
              { val: 3, label: 'Substantial Correlation', bg: 'bg-primary-fixed' },
              { val: 2, label: 'Moderate Correlation', bg: 'bg-secondary-container' },
              { val: 1, label: 'Slight Correlation', bg: 'bg-surface-container-highest' },
            ].map(item => (
              <div key={item.val} className="flex items-center gap-3">
                <span className={cn("w-7 h-7 rounded border border-outline-variant flex items-center justify-center font-mono font-bold text-[13px]", item.bg)}>
                  {item.val}
                </span>
                <span className="text-[14px] text-on-surface font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden border-t-2 border-t-primary-brand">
        <div className="px-6 py-5 border-b border-outline-variant flex justify-between items-center bg-surface-bright">
          <h3 className="text-[18px] font-display font-bold text-primary-brand tracking-tight">Course: CS-702 (Artificial Neural Networks)</h3>
          <div className="flex items-center gap-2 text-secondary opacity-60">
            <Info size={16} />
            <span className="text-[12px] font-mono font-bold tracking-tight">Horizontal scroll to view all outcomes</span>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-surface-container-high border-b border-outline-variant">
                <th className="sticky left-0 z-20 bg-surface-container-high p-5 border-r border-outline-variant text-[11px] font-bold text-primary-brand uppercase tracking-widest min-w-[300px]">Experiment Title</th>
                {Array.from({ length: 12 }).map((_, i) => (
                  <th key={i} className="p-4 border-r border-outline-variant text-center text-[11px] font-bold text-secondary uppercase font-sans w-14">
                    PO{i + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant bg-white">
              {[
                { code: 'ANN-01', title: 'McCulloch-Pitts Neuron Model', values: [3, 2, 1, 0, 3, 0, 0, 0, 1, 2, 0, 2] },
                { code: 'ANN-02', title: 'Perceptron Learning Algorithm', values: [3, 3, 2, 1, 3, 0, 0, 0, 1, 1, 0, 2] },
                { code: 'ANN-03', title: 'Backpropagation Network Design', values: [3, 3, 3, 2, 3, 0, 0, 0, 2, 2, 0, 3] },
                { code: 'ANN-04', title: 'Radial Basis Function Network', values: [3, 2, 3, 2, 3, 0, 0, 0, 1, 1, 0, 2] },
                { code: 'ANN-05', title: 'Kohonen Self-Organizing Maps', values: [2, 3, 3, 3, 3, 0, 0, 0, 2, 2, 0, 3] },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-surface-container-low transition-colors group">
                  <td className="sticky left-0 z-10 bg-white group-hover:bg-surface-container-low p-5 border-r border-outline-variant border-b border-outline-variant">
                    <div className="flex flex-col">
                      <span className="text-[13px] font-mono font-bold text-primary-brand">{row.code}</span>
                      <span className="text-[14px] text-on-surface-variant font-medium">{row.title}</span>
                    </div>
                  </td>
                  {row.values.map((v, i) => (
                    <td key={i} className="p-4 border-r border-outline-variant text-center">
                      {v > 0 ? (
                        <span className={cn(
                          "inline-flex w-7 h-7 rounded items-center justify-center font-mono font-bold text-[13px] border",
                          v === 3 ? "bg-primary-fixed text-primary-brand border-primary-fixed-dim" : 
                          v === 2 ? "bg-secondary-container text-on-secondary-container border-secondary-fixed" :
                          "bg-surface-container-highest text-on-surface-variant border-outline-variant"
                        )}>
                          {v}
                        </span>
                      ) : (
                        <span className="text-outline-variant opacity-30 font-mono">-</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
