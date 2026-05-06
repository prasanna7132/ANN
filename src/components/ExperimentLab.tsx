import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, PlayCircle, Info, ChevronRight, BarChart3, Binary, SquareTerminal, SlidersHorizontal as Tune } from 'lucide-react';
import { cn } from '@/lib/utils';

export const ExperimentLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'theory' | 'procedure' | 'simulation' | 'assessment'>('simulation');
  const [hiddenLayers, setHiddenLayers] = useState(2);
  const [isSimulating, setIsSimulating] = useState(false);

  return (
    <div className="space-y-6">
      <div className="border-b border-outline-variant pb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
          <div className="flex-1">
            <span className="inline-block bg-tertiary-container text-on-tertiary-container text-[11px] font-bold tracking-widest px-3 py-1 rounded uppercase mb-4">
              ANN PRACTICAL 03
            </span>
            <h2 className="text-[42px] font-display font-bold text-primary-brand mb-4 leading-tight">Backpropagation Algorithm</h2>
            <p className="text-[16px] text-on-surface-variant max-w-3xl leading-relaxed opacity-90">
              Implementation and analysis of the backpropagation algorithm for training multi-layer feedforward neural networks using gradient descent optimization.
            </p>
          </div>
          
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-lg flex flex-col gap-4 min-w-[240px] overflow-hidden group">
            <h3 className="text-[11px] font-bold tracking-[0.15em] text-secondary border-b border-outline-variant pb-3 uppercase">
               MAPPING HIGHLIGHT
            </h3>
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-mono font-bold text-primary-brand">LO: 3.2</span>
              <div className="w-2.5 h-2.5 rounded-full bg-on-tertiary-container shadow-[0_0_8px_rgba(0,173,173,0.5)]" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-mono font-bold text-primary-brand">PO: 1, 2, 4</span>
              <div className="w-2.5 h-2.5 rounded-full bg-on-tertiary-container shadow-[0_0_8px_rgba(0,173,173,0.5)]" />
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-12 mt-10 border-b border-surface-container">
          {['theory', 'procedure', 'simulation', 'assessment'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={cn(
                "text-[14px] font-bold tracking-wider uppercase pb-3 transition-all relative cursor-pointer",
                activeTab === tab ? "text-primary-brand border-b-2 border-primary-brand" : "text-secondary opacity-60 hover:opacity-100"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'simulation' ? (
          <motion.div 
            key="simulation"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-3 flex flex-col gap-6">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary-brand" />
                <h3 className="text-[16px] font-display font-medium text-primary-brand mb-6 flex items-center gap-2">
                  <Binary size={18} /> Network Parameters
                </h3>
                <div className="space-y-6">
                  <ParamInput label="LEARNING RATE (η)" defaultValue="0.01" />
                  <ParamInput label="EPOCHS" defaultValue="1000" />
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-secondary uppercase tracking-widest">ACTIVATION</label>
                    <select className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-2.5 outline-none font-sans text-sm">
                      <option>Sigmoid</option>
                      <option>ReLU</option>
                      <option>Tanh</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-secondary uppercase tracking-widest">HIDDEN LAYERS</label>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setHiddenLayers(Math.max(1, hiddenLayers - 1))} className="w-10 h-10 rounded border border-outline-variant flex items-center justify-center text-secondary hover:bg-surface-container transition-colors">-</button>
                      <div className="flex-1 text-center font-mono font-bold text-primary-brand text-[18px] bg-surface-container-low py-1.5 rounded">{hiddenLayers}</div>
                      <button onClick={() => setHiddenLayers(Math.min(5, hiddenLayers + 1))} className="w-10 h-10 rounded border border-outline-variant flex items-center justify-center text-secondary hover:bg-surface-container transition-colors">+</button>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setIsSimulating(!isSimulating)}
                  className={cn(
                    "mt-10 w-full py-4 text-[13px] font-bold tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-md uppercase",
                    isSimulating ? "bg-on-tertiary-container text-white" : "bg-primary-brand text-on-primary hover:brightness-110"
                  )}
                >
                  <PlayCircle size={20} className={cn(isSimulating && "animate-pulse")} />
                  {isSimulating ? 'SIMULATING...' : 'RUN SIMULATION'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex-1 min-h-[550px] flex flex-col">
                <div className="flex justify-between items-center mb-6 border-b border-outline-variant pb-4">
                  <h3 className="text-[18px] font-display font-medium text-primary-brand">Network Topology</h3>
                  <div className="flex gap-4">
                    <span className="bg-tertiary-container text-on-tertiary-container text-[11px] font-bold px-3 py-1 rounded tracking-widest uppercase">
                      {isSimulating ? 'ACTIVE' : 'IDLE'}
                    </span>
                    <span className="text-[13px] font-mono text-secondary flex items-center gap-1.5 font-bold">
                      <Timer size={16} /> 00:14s
                    </span>
                  </div>
                </div>
                <div className="flex-1 bg-surface-container-low border border-dashed border-outline-variant flex items-center justify-center rounded-xl overflow-hidden relative grayscale group">
                   <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuARrnMmEbc8Omqr78Os7CBiA6B9lo0XLk0thhUvCMIcTg4U42pOL_cztop8GvOfIrw2NdOosTcWW2Vg3fAY0yrcXg5oUP_dhbUR5PJ4kI7k9sH4uB1S6T9N-Zt0Gjm6q44GnQa6vK7ghVmewuyUCXoTit2twXgOW4-fCR4d-v3vkyQXwOH7_HRJdacEwmCX3DV837nz9E5xN1y1i1Xg9Tt739JGBo2JZeDlsEKxmyTcl1E9TSVibtZpTXHneaY92HgVIEuBZVIuF46i"
                    alt="Visualization"
                    className={cn("w-full h-full object-cover mix-blend-multiply opacity-60 transition-all duration-1000", isSimulating && "grayscale-0 opacity-100")}
                  />
                  {isSimulating && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute bottom-6 bg-surface p-3 rounded-lg border border-outline-variant shadow-lg flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase">
                      <span className="text-on-tertiary-container animate-pulse">● Forward Pass</span>
                      <ChevronRight size={12} className="text-secondary" />
                      <span className="text-primary-brand underline">● Error Calculation</span>
                      <ChevronRight size={12} className="text-secondary" />
                      <span className="opacity-40">○ Weight Update</span>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-6">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary-brand" />
                <h3 className="text-[16px] font-display font-medium text-primary-brand mb-8 flex items-center gap-2">
                  <BarChart3 size={18} /> Performance
                </h3>
                <div className="space-y-8">
                  <MetricItem title="CURRENT EPOCH" value="452" subValue="/ 1000" progress={45} />
                  <MetricItem title="LOSS (MSE)" value="0.0241" trend="down" />
                  <MetricItem title="ACCURACY" value="92.4%" trend="up" />
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="h-[500px] flex items-center justify-center border border-dashed border-outline-variant rounded-xl opacity-30">
            <SquareTerminal size={48} strokeWidth={1} />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ParamInput = ({ label, defaultValue }: any) => (
  <div className="space-y-2">
    <label className="block text-[11px] font-bold text-secondary uppercase tracking-widest">{label}</label>
    <input defaultValue={defaultValue} className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-2.5 outline-none font-mono text-sm font-bold text-primary-brand" />
  </div>
);

const MetricItem = ({ title, value, subValue, progress, trend }: any) => (
  <div className="space-y-3">
    <span className="text-[11px] font-bold text-secondary uppercase tracking-widest opacity-60">{title}</span>
    <div className="flex items-end justify-between">
      <div className="flex items-end gap-1">
        <span className="text-[28px] font-display font-bold text-primary-brand leading-none">{value}</span>
        {subValue && <span className="text-[14px] font-mono font-bold text-on-tertiary-container mb-0.5">{subValue}</span>}
      </div>
      {trend && <span className={cn("material-symbols-outlined text-on-tertiary-container", trend === 'down' ? "rotate-180" : "")}>trending_up</span>}
    </div>
    {progress !== undefined && (
      <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
        <div className="bg-on-tertiary-container h-full rounded-full" style={{ width: `${progress}%` }} />
      </div>
    )}
  </div>
);
