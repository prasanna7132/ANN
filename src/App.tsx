import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StudentDashboard } from '@/components/StudentDashboard';
import { FacultyAnalytics } from '@/components/FacultyAnalytics';
import { ExperimentLab } from '@/components/ExperimentLab';
import { MappingMatrix } from '@/components/MappingMatrix';
import { UserProfile } from '@/components/UserProfile';
import { AuthScreen } from '@/components/Auth/AuthScreen';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { ExperimentDetail } from '@/components/ExperimentDetail';
import { EXPERIMENTS, ViewType } from '@/types';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState<ViewType>('DASHBOARD');
  const [selectedExperimentId, setSelectedExperimentId] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center dot-pattern">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-brand border-t-transparent rounded-full animate-spin" />
          <span className="text-[12px] font-bold tracking-widest text-secondary uppercase animate-pulse">Initializing Lab...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  const handleExperimentClick = (id: string) => {
    setSelectedExperimentId(id);
    setCurrentView('EXPERIMENT_DETAIL');
  };

  const renderView = () => {
    switch (currentView) {
      case 'DASHBOARD': return <StudentDashboard onExperimentClick={handleExperimentClick} />;
      case 'ANALYTICS': return <FacultyAnalytics />;
      case 'LAB': return <ExperimentLab />;
      case 'MAPPING': return <MappingMatrix />;
      case 'PROFILE': return <UserProfile />;
      case 'EXPERIMENT_DETAIL': {
        const experiment = EXPERIMENTS.find(e => e.id === selectedExperimentId);
        if (!experiment) return <StudentDashboard onExperimentClick={handleExperimentClick} />;
        return (
          <ExperimentDetail 
            experiment={experiment} 
            onBack={() => setCurrentView('DASHBOARD')} 
          />
        );
      }
      default: return <StudentDashboard onExperimentClick={handleExperimentClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface selection:bg-on-tertiary-container selection:text-white">
      <TopBar onProfileClick={() => setCurrentView('PROFILE')} />
      <Sidebar 
        currentView={currentView} 
        onViewChange={(view) => setCurrentView(view)} 
      />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-[1440px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-outline-variant bg-surface-container-lowest px-8 py-8">
          <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <span className="text-[12px] font-bold tracking-[0.2em] text-primary-brand uppercase font-display">NEURALLAB AI</span>
              <p className="text-[14px] text-secondary mt-2">
                © 2024 Institute of Neural Technology | NBA Accredited Facility
              </p>
            </div>
            <div className="flex gap-8">
              {['Documentation', 'Support', 'Ethics Policy'].map((item) => (
                <a 
                  key={item}
                  href="#" 
                  className="text-[13px] font-bold text-secondary hover:text-on-tertiary-container transition-colors tracking-tight uppercase"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
