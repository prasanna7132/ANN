import React from 'react';
import { motion } from 'motion/react';
import { Experiment } from '@/types';
import { 
  ArrowLeft, 
  BookOpen, 
  Target, 
  Award, 
  Activity, 
  Clock, 
  CheckCircle2, 
  RotateCw, 
  Lock,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExperimentDetailProps {
  experiment: Experiment;
  onBack: () => void;
}

export const ExperimentDetail: React.FC<ExperimentDetailProps> = ({ experiment, onBack }) => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[12px] font-bold tracking-widest text-secondary uppercase hover:text-primary-brand transition-colors group w-fit cursor-pointer"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </button>
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 border-b border-outline-variant pb-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-primary-container text-on-primary-container text-[11px] font-bold tracking-widest px-3 py-1 rounded uppercase border border-outline-variant">
                Practical {experiment.code}
              </span>
              <StatusBadge status={experiment.status} />
            </div>
            <h2 className="text-[42px] font-display font-bold text-primary-brand leading-tight">
              {experiment.title}
            </h2>
            <p className="text-[18px] text-on-surface-variant mt-2 font-display italic opacity-70">
              {experiment.subtitle}
            </p>
          </div>
          
          {experiment.status === 'COMPLETED' && experiment.results && (
            <div className="bg-on-tertiary-container text-white px-8 py-6 rounded-2xl shadow-xl flex flex-col items-center justify-center min-w-[160px] border border-white/20">
               <span className="text-[11px] font-bold tracking-widest uppercase opacity-80 mb-1">FINAL SCORE</span>
               <span className="text-[48px] font-display font-bold leading-none">{experiment.results.score}</span>
               <span className="text-[12px] font-bold mt-1 opacity-70">/ 100</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Description & Objectives */}
        <div className="lg:col-span-8 space-y-8">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-sm">
            <h3 className="text-[18px] font-display font-bold text-primary-brand mb-6 flex items-center gap-2">
              <BookOpen size={20} className="text-secondary" /> Technical Briefing
            </h3>
            <p className="text-[16px] text-on-surface-variant leading-relaxed">
              {experiment.description || 'Detailed technical documentation is currently being synchronized for this module.'}
            </p>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-sm">
            <h3 className="text-[18px] font-display font-bold text-primary-brand mb-6 flex items-center gap-2">
              <Target size={20} className="text-secondary" /> Learning Objectives
            </h3>
            <div className="space-y-4">
              {(experiment.objectives || [
                'Understand system architecture fundamentals.',
                'Analyze data processing pipelines.',
                'Verify algorithm convergence against benchmark datasets.'
              ]).map((objective, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-surface-bright border border-outline-variant group hover:border-on-tertiary-container transition-colors">
                  <div className="w-6 h-6 rounded-full bg-on-tertiary-container/10 flex items-center justify-center text-on-tertiary-container shrink-0 mt-0.5">
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <span className="text-[14px] text-on-surface font-medium leading-relaxed">{objective}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Results & Info */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm border-t-4 border-t-primary-brand">
            <h3 className="text-[14px] font-sans font-bold text-on-surface uppercase tracking-tight mb-6 flex justify-between items-center">
              Performance Report
              <Activity size={18} className="text-secondary opacity-30" />
            </h3>
            
            <div className="space-y-6">
              <ResultRow 
                icon={Award} 
                label="Accuracy" 
                value={experiment.results?.accuracy || 'N/A'} 
                isPending={experiment.status !== 'COMPLETED'}
              />
              <ResultRow 
                icon={Clock} 
                label="Completion Time" 
                value={experiment.results?.timeTaken || 'N/A'} 
                isPending={experiment.status !== 'COMPLETED'}
              />
            </div>

            {experiment.status === 'IN_PROGRESS' && (
              <div className="mt-8 pt-8 border-t border-outline-variant">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">Active Progress</span>
                  <span className="text-[14px] font-mono font-bold text-primary-brand">{experiment.progress}%</span>
                </div>
                <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${experiment.progress}%` }}
                    className="h-full bg-primary-brand rounded-full"
                  />
                </div>
              </div>
            )}
          </section>

          <div className="p-6 bg-surface-container-low border border-outline-variant rounded-2xl">
            <h4 className="text-[11px] font-bold text-secondary uppercase tracking-widest mb-4">Environment Status</h4>
            <div className="space-y-3">
              <InfoRow label="Sandbox Type" value="CPU/GPU Cloud" />
              <InfoRow label="SDK Version" value="V-ANN 2.4.0" />
              <InfoRow label="Auth Method" value="Biometric/SSO" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: Experiment['status'] }) => {
  const styles = {
    COMPLETED: "bg-on-tertiary-container/10 text-on-tertiary-container border-on-tertiary-container/20",
    IN_PROGRESS: "bg-primary-brand/10 text-primary-brand border-primary-brand/20",
    NOT_STARTED: "bg-secondary/10 text-secondary border-secondary/20",
    LOCKED: "bg-surface-variant text-secondary opacity-50 border-outline-variant"
  };

  const icons = {
    COMPLETED: <CheckCircle2 size={12} />,
    IN_PROGRESS: <RotateCw size={12} className="animate-spin-slow" />,
    NOT_STARTED: null,
    LOCKED: <Lock size={12} />
  };

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-bold tracking-widest uppercase border",
      styles[status]
    )}>
      {icons[status]}
      {status.replace('_', ' ')}
    </span>
  );
};

const ResultRow = ({ icon: Icon, label, value, isPending }: any) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
        <Icon size={16} />
      </div>
      <span className="text-[13px] text-on-surface-variant font-medium">{label}</span>
    </div>
    <span className={cn(
      "text-[14px] font-mono font-bold",
      isPending ? "text-secondary opacity-30 italic" : "text-primary-brand"
    )}>
      {isPending ? 'PENDING' : value}
    </span>
  </div>
);

const InfoRow = ({ label, value }: any) => (
  <div className="flex justify-between items-center text-[12px]">
    <span className="text-secondary">{label}</span>
    <span className="text-primary-brand font-bold">{value}</span>
  </div>
);
