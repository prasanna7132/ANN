import React from 'react';
import { motion } from 'motion/react';
import { Clock, TrendingUp, Flag, Eye as Visibility, Filter, Download } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', time: 30, progress: 65 },
  { name: 'Tue', time: 45, progress: 70 },
  { name: 'Wed', time: 42, progress: 78 },
  { name: 'Thu', time: 50, progress: 75 },
  { name: 'Fri', time: 38, progress: 82 },
];

export const FacultyAnalytics: React.FC = () => {
  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-[36px] font-display font-bold text-primary-brand mb-2 leading-tight">Faculty Analytics Dashboard</h2>
        <p className="text-[16px] text-on-surface-variant leading-relaxed opacity-80">
          Real-time monitoring and engagement metrics for active lab sessions.
        </p>
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard 
          title="Average Time Spent" 
          value="42" 
          unit="minutes/session"
          trend="+5% vs last week"
          icon={Clock}
        />
        <MetricCard 
          title="Student Progress Rate" 
          value="78%" 
          progressBar={78}
          icon={TrendingUp}
        />
        <MetricCard 
          title="LO Attainment" 
          value="3.2" 
          unit="/ 4.0"
          attainmentLevels={[1,1,1,0]}
          icon={Flag}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Monitoring */}
        <div className="lg:col-span-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[18px] font-display font-bold text-primary-brand">Live Monitoring</h3>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-on-tertiary-container opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-on-tertiary-container"></span>
              </span>
              <span className="text-[11px] font-bold tracking-widest text-on-tertiary-container uppercase">12 ACTIVE</span>
            </div>
          </div>
          
          <div className="space-y-3">
            {[
              { name: 'Alice Smith', exp: 'Exp 3: Backprop', initial: 'AS' },
              { name: 'Bob Johnson', exp: 'Exp 2: Hebbian', initial: 'BJ' },
              { name: 'Charlie Kim', exp: 'Exp 3: Backprop', initial: 'CK' },
              { name: 'David Lee', exp: 'Exp 1: Perceptron', initial: 'DL' },
            ].map((student, idx) => (
              <div key={idx} className="flex items-center justify-between p-3.5 rounded-lg border border-outline-variant bg-surface-bright hover:bg-surface-container transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-[10px] uppercase border border-outline-variant">
                    {student.initial}
                  </div>
                  <div>
                    <p className="text-[13px] font-mono font-bold text-on-surface">{student.name}</p>
                    <p className="text-[11px] text-on-surface-variant uppercase font-sans tracking-tight">{student.exp}</p>
                  </div>
                </div>
                <Visibility size={16} className="text-on-tertiary-container opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2.5 border border-secondary text-secondary rounded font-bold text-[11px] tracking-wider uppercase hover:bg-surface-container-low transition-colors">
            VIEW ALL ACTIVE
          </button>
        </div>

        {/* Performance Chart / Table */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm flex flex-col">
          <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-bright">
            <h3 className="text-[18px] font-display font-bold text-primary-brand">Student Performance Data</h3>
            <div className="flex gap-2">
              <button className="p-2 border border-outline-variant rounded hover:bg-surface-container-low transition-colors text-secondary"><Filter size={18} /></button>
              <button className="p-2 border border-outline-variant rounded hover:bg-surface-container-low transition-colors text-secondary"><Download size={18} /></button>
            </div>
          </div>
          <div className="flex-grow overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th className="p-4 text-[11px] font-bold tracking-widest text-on-surface-variant uppercase font-sans">Student Name</th>
                  <th className="p-4 text-[11px] font-bold tracking-widest text-on-surface-variant uppercase font-sans">Experiment Status</th>
                  <th className="p-4 text-[11px] font-bold tracking-widest text-on-surface-variant uppercase font-sans">Time (MIN)</th>
                  <th className="p-4 text-[11px] font-bold tracking-widest text-on-surface-variant uppercase font-sans">Score</th>
                  <th className="p-4 text-[11px] font-bold tracking-widest text-on-surface-variant uppercase font-sans text-right">Action</th>
                </tr>
              </thead>
              <tbody className="text-[13px] font-mono text-on-surface">
                {[
                  { name: 'Alice Smith', status: 'In Progress', time: 45, score: 85, badge: 'bg-tertiary-fixed text-on-tertiary-fixed' },
                  { name: 'Bob Johnson', status: 'Completed', time: 62, score: 92, badge: 'bg-surface-variant text-on-surface-variant' },
                  { name: 'Charlie Kim', status: 'In Progress', time: 12, score: '-', badge: 'bg-tertiary-fixed text-on-tertiary-fixed' },
                  { name: 'Diana Prince', status: 'Stalled', time: 89, score: 64, badge: 'bg-error-container text-on-error-container' },
                  { name: 'Ethan Hunt', status: 'Completed', time: 35, score: 98, badge: 'bg-surface-variant text-on-surface-variant' },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-outline-variant hover:bg-surface-bright transition-colors group">
                    <td className="p-4 font-bold">{row.name}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${row.badge}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="p-4 opacity-70">{row.time}</td>
                    <td className="p-4 text-primary-brand font-bold">{row.score}</td>
                    <td className="p-4 text-right">
                      <button className="text-primary-brand hover:underline font-bold text-[12px] uppercase opacity-70 hover:opacity-100 transition-opacity">Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

interface MetricCardProps {
  title: string;
  value: string;
  unit?: string;
  trend?: string;
  progressBar?: number;
  attainmentLevels?: number[];
  icon: React.ElementType;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, unit, trend, progressBar, attainmentLevels, icon: Icon }) => (
  <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 border-t-2 border-t-primary-brand shadow-sm relative overflow-hidden group">
    <div className="flex justify-between items-start mb-4">
      <h3 className="text-[14px] font-sans font-bold text-on-surface uppercase tracking-tight">{title}</h3>
      <Icon className="text-secondary opacity-30 group-hover:opacity-100 transition-opacity duration-300" size={20} />
    </div>
    <div className="flex items-end gap-2">
      <span className="text-[32px] font-display font-bold text-primary-brand leading-none">{value}</span>
      {unit && <span className="text-[13px] text-on-surface-variant mb-1 font-mono">{unit}</span>}
    </div>
    {trend && (
      <div className="mt-4 flex items-center gap-2">
        <TrendingUp size={14} className="text-on-tertiary-container" />
        <span className="text-[11px] font-mono font-bold text-on-tertiary-container uppercase tracking-tight">{trend}</span>
      </div>
    )}
    {progressBar !== undefined && (
      <div className="mt-6 w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progressBar}%` }}
          className="bg-on-tertiary-container h-full rounded-full" 
        />
      </div>
    )}
    {attainmentLevels && (
      <div className="mt-6 flex gap-1.5">
        {attainmentLevels.map((lvl, i) => (
          <div key={i} className={`flex-1 h-1.5 rounded-sm ${lvl ? 'bg-on-tertiary-container' : 'bg-surface-container-high'}`} />
        ))}
      </div>
    )}
  </div>
);
