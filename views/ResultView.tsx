
import React from 'react';
import { HealthStatus, Measurement } from '../types';
import { IMAGES } from '../constants';

interface ResultViewProps {
  result: Partial<Measurement>;
  onHistory: () => void;
  onBack: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ result, onHistory, onBack }) => {
  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark transition-colors duration-300 min-h-screen">
      <div className="flex items-center p-6 justify-between bg-white dark:bg-background-dark">
        <div 
          onClick={onBack}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 dark:bg-primary/20 cursor-pointer"
        >
          <span className="material-symbols-outlined text-primary text-[24px]">arrow_back_ios_new</span>
        </div>
        <h2 className="text-primary dark:text-primary font-bold text-lg leading-tight tracking-tight">Measurement Result</h2>
        <div className="flex size-10 items-center justify-end">
          <span className="material-symbols-outlined text-primary text-[24px]">more_horiz</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center px-6 pt-8 pb-12">
        <div className="w-full flex justify-center mb-8">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 rounded-full blur-2xl"></div>
            <div 
              className="w-full aspect-[3/2] rounded-xl flex items-center justify-center bg-center bg-no-repeat bg-contain"
              style={{ backgroundImage: `url("${IMAGES.CAT_ILLUSTRATION}")` }}
            ></div>
          </div>
        </div>

        <div className="w-full bg-white dark:bg-white/5 p-10 rounded-xl soft-shadow text-center flex flex-col items-center border border-primary/5">
          <h1 className="text-[#151415] dark:text-white tracking-tight text-[56px] font-bold leading-none mb-4">
            {result.bpm} <span className="text-xl font-medium text-primary uppercase tracking-widest">BPM</span>
          </h1>
          
          <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-status-attention/30 px-6 mb-6">
            <span className="material-symbols-outlined text-[16px] text-[#2D5A63]">check_circle</span>
            <p className="text-[#2D5A63] text-sm font-semibold leading-normal">{result.status}</p>
          </div>
          
          <p className="text-neutral-500 dark:text-neutral-300 text-base font-normal leading-relaxed px-4">
            {result.note || "Your cat's breathing is within the healthy resting range. This indicates a relaxed and peaceful state."}
          </p>
        </div>

        <div className="w-full mt-10 space-y-4">
          <div className="flex justify-between items-center py-4 border-b border-primary/10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">calendar_today</span>
              <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Date</span>
            </div>
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">
              {result.date || new Date().toLocaleString([], { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <div className="flex justify-between items-center py-4 border-b border-primary/10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">pets</span>
              <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">State</span>
            </div>
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">{result.state || 'Resting'}</span>
          </div>
        </div>
      </div>

      <div className="p-6 pb-10 flex flex-col gap-4 bg-white dark:bg-background-dark">
        <button 
          onClick={onBack}
          className="w-full h-14 bg-accent-yellow hover:brightness-95 transition-all text-[#4A442D] font-bold text-base rounded-xl flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">bookmark</span>
          Save to Health Log
        </button>
        <button 
          onClick={onHistory}
          className="w-full h-14 bg-primary/10 dark:bg-primary/20 hover:bg-primary/20 text-primary font-bold text-base rounded-xl flex items-center justify-center"
        >
          View History
        </button>
      </div>
    </div>
  );
};

export default ResultView;
