
import React from 'react';
import { ViewType } from '../types';

interface BottomNavProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  onCameraClick: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, onViewChange, onCameraClick }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 h-24 px-8 pt-2 pb-8 flex justify-between items-center z-40">
      <button 
        onClick={() => onViewChange('dashboard')}
        className={`flex flex-col items-center gap-1 ${activeView === 'dashboard' ? 'text-primary' : 'text-[#747075] dark:text-gray-500'}`}
      >
        <span className="material-symbols-outlined">home</span>
        <span className="text-[10px] font-bold">Home</span>
      </button>

      <button 
        onClick={() => onViewChange('history')}
        className={`flex flex-col items-center gap-1 ${activeView === 'history' ? 'text-primary' : 'text-[#747075] dark:text-gray-500'}`}
      >
        <span className="material-symbols-outlined">history</span>
        <span className="text-[10px] font-bold">History</span>
      </button>

      {/* Spacer for FAB */}
      <div className="w-16"></div>

      {/* FAB - Central Button */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-8 z-50">
        <button 
          onClick={onCameraClick}
          className="bg-accent-yellow hover:scale-105 active:scale-95 transition-all duration-200 size-20 rounded-full flex flex-col items-center justify-center shadow-xl border-4 border-white dark:border-background-dark"
        >
          <span className="material-symbols-outlined text-gray-800 text-3xl mb-0.5">photo_camera</span>
          <span className="text-[10px] font-bold text-gray-800 uppercase tracking-tighter">Start</span>
        </button>
      </div>

      <button className="flex flex-col items-center gap-1 text-[#747075] dark:text-gray-500">
        <span className="material-symbols-outlined">insights</span>
        <span className="text-[10px] font-bold">Insights</span>
      </button>

      <button className="flex flex-col items-center gap-1 text-[#747075] dark:text-gray-500">
        <span className="material-symbols-outlined">settings</span>
        <span className="text-[10px] font-bold">Settings</span>
      </button>
    </div>
  );
};

export default BottomNav;
