import React from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Mail, 
  Calendar, 
  ShieldCheck, 
  LogOut, 
  Award,
  BookOpen,
  History
} from 'lucide-react';
import { cn } from '../lib/utils';

export const UserProfile: React.FC = () => {
  const { profile, signOut } = useAuth();

  if (!profile) return null;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="bg-surface-container-lowest border border-outline-variant border-t-2 border-t-primary-brand rounded-2xl p-8 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <User size={160} />
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="w-32 h-32 rounded-3xl bg-primary-container text-on-primary-container flex items-center justify-center border-4 border-surface font-display text-[48px] font-bold shadow-xl overflow-hidden">
             {profile.photoURL ? (
               <img src={profile.photoURL} alt={profile.displayName} className="w-full h-full object-cover" />
             ) : (
               profile.displayName?.[0]
             )}
          </div>
          <div className="text-center md:text-left flex-1">
            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
              <h2 className="text-[32px] font-display font-bold text-primary-brand">{profile.displayName}</h2>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-on-tertiary-container/10 text-on-tertiary-container text-[11px] font-bold tracking-widest uppercase border border-on-tertiary-container/20">
                 {profile.role}
              </span>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-secondary">
              <div className="flex items-center gap-1.5">
                <Mail size={16} />
                <span className="text-[14px] font-sans">{profile.email}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={16} />
                <span className="text-[14px] font-sans">Joined {new Date(profile.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          <button 
             onClick={() => signOut()}
             className="flex items-center gap-2 px-6 py-3 rounded-xl border border-error text-error font-bold text-[12px] uppercase tracking-widest hover:bg-error-container hover:text-on-error-container transition-all active:scale-[0.98]"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard icon={Award} label="Experiments Completed" value="4" subValue="/ 10" />
        <StatsCard icon={BookOpen} label="Average Grade" value="A-" subValue="Excellent" />
        <StatsCard icon={History} label="Lab Hours" value="24.5" subValue="This Semester" />
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-sm">
        <h3 className="text-[18px] font-display font-bold text-primary-brand mb-6 flex items-center gap-2">
          <ShieldCheck size={20} /> Identity Verification
        </h3>
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-surface-bright border border-outline-variant flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-lg bg-on-tertiary-container/10 flex items-center justify-center text-on-tertiary-container">
                 <Mail size={20} />
               </div>
               <div>
                  <p className="text-[14px] font-bold text-on-surface">Email Verification</p>
                  <p className="text-[12px] text-secondary">Verified on {new Date(profile.createdAt).toLocaleDateString()}</p>
               </div>
            </div>
            <span className="text-on-tertiary-container font-bold text-[11px] tracking-widest bg-on-tertiary-container/10 px-2 py-0.5 rounded border border-on-tertiary-container/20 uppercase">SECURE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatsCard = ({ icon: Icon, label, value, subValue }: any) => (
  <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center group-hover:scale-110 transition-transform">
        <Icon size={20} />
      </div>
      <span className="text-[11px] font-bold tracking-widest text-secondary uppercase">{label}</span>
    </div>
    <div className="flex items-baseline gap-2">
      <span className="text-[28px] font-display font-bold text-primary-brand">{value}</span>
      <span className="text-[13px] font-mono text-secondary">{subValue}</span>
    </div>
  </div>
);
