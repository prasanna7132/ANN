import React from 'react';
import { Microscope } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { ViewType } from '../types';

interface TopBarProps {
  onProfileClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onProfileClick }) => {
  const { profile } = useAuth();
  
  return (
    <header className="bg-surface text-primary-brand border-b border-outline-variant fixed top-0 left-0 right-0 h-16 z-50 bg-opacity-95 backdrop-blur-sm flex justify-between items-center px-6">
      <div className="flex items-center gap-2 cursor-pointer active:opacity-80 transition-opacity">
        <div className="bg-primary-brand text-on-primary p-1.5 rounded-lg shadow-sm">
          <Microscope size={24} />
        </div>
        <h1 className="text-[18px] font-display font-bold text-primary-brand tracking-tight ml-1">NeuralLab AI</h1>
      </div>
      
      <div 
        onClick={onProfileClick}
        className="flex items-center gap-4 cursor-pointer active:opacity-80 transition-opacity hover:bg-surface-container-low px-3 py-1.5 rounded-full border border-transparent hover:border-outline-variant"
      >
        <span className="text-[12px] font-bold tracking-wider text-on-surface-variant uppercase font-sans">
          {profile?.displayName || 'Faculty Profile'}
        </span>
        <div className="h-8 w-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center border border-outline-variant overflow-hidden">
          {profile?.photoURL ? (
            <img 
              src={profile.photoURL} 
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-bold text-[12px]">{profile?.displayName?.[0] || 'FP'}</span>
          )}
        </div>
      </div>
    </header>
  );
};
