import React from 'react';
import { motion } from 'motion/react';
import { PlayCircle, ArrowRight, CheckCircle2, RotateCw, Lock } from 'lucide-react';
import { EXPERIMENTS } from '@/types';
import { cn } from '@/lib/utils';

interface StudentDashboardProps {
  onExperimentClick: (id: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onExperimentClick }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-12 gap-6">
        {/* Welcome Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-12 lg:col-span-8 bg-surface-container-lowest border border-outline-variant border-t-2 border-t-primary-brand rounded-xl p-8 shadow-sm flex flex-col justify-between"
        >
          <div>
            <span className="text-[12px] font-bold tracking-[0.1em] text-secondary mb-3 block uppercase">SEMESTER VII - APPLIED AI</span>
            <h2 className="text-[36px] font-display font-bold text-primary-brand mb-3 leading-tight">Welcome back, Scholar.</h2>
            <p className="text-[16px] text-on-surface-variant max-w-2xl leading-relaxed">
              Your virtual laboratory environment is fully initialized. You have completed 4 out of 10 required practicals for the Artificial Neural Network module.
            </p>
          </div>
          <div className="mt-10">
            <div className="flex justify-between items-end mb-3">
              <span className="text-[13px] font-medium tracking-wider text-secondary uppercase font-mono">OVERALL PROGRESS</span>
              <span className="text-[18px] font-display font-bold text-primary-brand">40%</span>
            </div>
            <div className="h-3 w-full bg-surface-container-high rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '40%' }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-on-tertiary-container rounded-full shadow-[0_0_12px_rgba(0,173,173,0.3)]"
              />
            </div>
          </div>
        </motion.div>

        {/* Up Next Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-12 lg:col-span-4 bg-primary-brand text-on-primary rounded-xl overflow-hidden relative shadow-sm flex flex-col min-h-[300px]"
        >
          <div 
            className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC6OltciF2LcD4IszTwjNd6T7I45ysGTpJBFpg7NRRbz4qVEvou_qvWcZtLtwMU-Lkb0YnW9nrYUwPLlMRfnLIADUcdQ6w-XIEE_qV99KBdZIv6L2rplJOwREe71hOrsQWHI6eDxWlWG5N7YQ7oIqTTc81_1ZWmHx2MjkO3zJkDh6gsX_U-wYa9Tobyx8xKRQrXQu5avmmucEqrKtE61ltzQh5kUZ7S8O8rvXjnTcoQ0fbHrIabwZsmaRAuSInEDbhpxeQJo9N2x52S')" }}
          />
          <div className="p-8 relative z-10 flex-grow flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <PlayCircle size={20} className="text-tertiary-fixed font-bold" />
                <span className="text-[12px] font-bold tracking-widest text-tertiary-fixed uppercase">UP NEXT</span>
              </div>
              <h3 className="text-[24px] font-display font-semibold mb-3 leading-tight">Experiment 5: MLP with Backpropagation</h3>
              <p className="text-[14px] text-primary-fixed-dim leading-relaxed opacity-80">
                Configure hidden layers and learning rates to optimize gradient descent on the provided dataset.
              </p>
            </div>
            <button 
              onClick={() => onExperimentClick('3')}
              className="mt-8 w-full py-3.5 bg-tertiary-fixed text-on-tertiary-fixed font-bold text-[12px] tracking-wider rounded uppercase flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-black/20"
            >
              INITIALIZE WORKSPACE
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-12 gap-6">
         {/* LO/PO Achievement Map */}
         <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-12 lg:col-span-5 bg-surface-container-lowest border border-outline-variant border-t-2 border-t-primary-brand rounded-xl p-8 shadow-sm"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[18px] font-display font-bold text-primary-brand">LO/PO Achievement Map</h3>
            <RotateCw size={20} className="text-secondary opacity-50" />
          </div>
          <div className="space-y-6">
            {[
              { label: 'LO1: Perceptron Architecture', value: 100, color: 'bg-on-tertiary-container' },
              { label: 'LO2: Feedforward Networks', value: 85, color: 'bg-on-tertiary-container' },
              { label: 'LO3: Backpropagation Algorithm', value: 40, color: 'bg-primary-brand' },
              { label: 'LO4: Convolutional Models', value: 0, color: 'bg-secondary' },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-[13px] font-mono mb-2">
                  <span className="text-on-surface font-medium">{item.label}</span>
                  <span className={cn("font-bold", item.value > 0 ? "text-on-tertiary-container" : "text-secondary")}>{item.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + (idx * 0.1) }}
                    className={cn("h-full rounded-full", item.color)} 
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experiment Registry */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="col-span-12 lg:col-span-7 bg-surface-container-lowest border border-outline-variant border-t-2 border-t-primary-brand rounded-xl flex flex-col shadow-sm max-h-[420px]"
        >
          <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-bright rounded-t-xl">
            <h3 className="text-[18px] font-display font-bold text-primary-brand">Practical Registry</h3>
            <button className="text-[12px] font-bold tracking-wider text-primary-brand hover:underline uppercase">VIEW ALL</button>
          </div>
          <div className="overflow-y-auto flex-grow p-2">
            <table className="w-full text-left border-collapse">
              <tbody>
                {EXPERIMENTS.map((exp) => (
                  <tr 
                    key={exp.id} 
                    onClick={() => onExperimentClick(exp.id)}
                    className={cn(
                      "border-b border-surface-container-high transition-colors cursor-pointer group",
                      exp.status === 'IN_PROGRESS' ? "bg-surface-container-low border-l-4 border-l-primary-brand" : "hover:bg-surface-container-low"
                    )}
                  >
                    <td className="p-5 w-16 text-center text-secondary font-mono font-bold">{exp.code.split('-')[1]}</td>
                    <td className="p-5">
                      <p className={cn("text-[14px] font-semibold transition-colors", exp.status === 'IN_PROGRESS' ? "text-primary-brand" : "text-on-surface")}>{exp.title}</p>
                      <p className="text-[13px] text-secondary mt-1 font-mono">{exp.subtitle}</p>
                      {exp.progress !== undefined && exp.progress !== null && (
                        <div className="mt-2.5 w-full max-w-[200px]">
                          <div className="h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${exp.progress}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full bg-primary-brand rounded-full"
                            />
                          </div>
                          <div className="flex justify-between mt-1">
                            <span className="text-[9px] font-bold text-secondary uppercase tracking-[0.05em]">Module Completion</span>
                            <span className="text-[9px] font-mono font-bold text-primary-brand">{exp.progress}%</span>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="p-5 text-right">
                      {exp.status === 'COMPLETED' && (
                        <span className="inline-flex items-center gap-1.5 bg-surface-container-high text-on-tertiary-container px-3 py-1 rounded text-[11px] font-bold tracking-wider uppercase border border-outline-variant">
                          <CheckCircle2 size={12} />
                          COMPLETED
                        </span>
                      )}
                      {exp.status === 'IN_PROGRESS' && (
                        <span className="inline-flex items-center gap-1.5 bg-primary-fixed text-on-primary-fixed-variant px-3 py-1 rounded text-[11px] font-bold tracking-wider uppercase border border-primary-fixed-dim">
                          <RotateCw size={12} className="animate-spin-slow" />
                          IN PROGRESS
                        </span>
                      )}
                      {exp.status === 'NOT_STARTED' && (
                        <span className="inline-flex items-center gap-1.5 bg-surface-container text-secondary px-3 py-1 rounded text-[11px] font-bold tracking-wider uppercase border border-outline-variant">
                          NOT STARTED
                        </span>
                      )}
                      {exp.status === 'LOCKED' && (
                        <span className="inline-flex items-center gap-1.5 bg-surface-container-highest text-secondary opacity-50 px-3 py-1 rounded text-[11px] font-bold tracking-wider uppercase border border-outline-variant">
                          <Lock size={12} />
                          LOCKED
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
