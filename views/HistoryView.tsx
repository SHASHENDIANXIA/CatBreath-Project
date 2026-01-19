
import React from 'react';
import { IMAGES, MOCK_MEASUREMENTS } from '../constants';
import { HealthStatus } from '../types';

const HistoryView: React.FC = () => {
  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col relative pb-24">
      {/* Top App Bar */}
      <div className="flex items-center px-6 pt-8 pb-4 justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-20">
        <div className="text-[#151415] dark:text-white flex size-10 items-center justify-center rounded-full bg-primary/10">
          <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
        </div>
        <h2 className="text-[#151415] dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center font-display">History & Profile</h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex items-center justify-center rounded-full size-10 bg-primary/10 text-[#151415] dark:text-white">
            <span className="material-symbols-outlined text-[24px]">settings</span>
          </button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="px-6 py-6">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div 
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-28 w-28 ring-4 ring-accent-yellow shadow-sm"
              style={{ backgroundImage: `url("${IMAGES.SIAMESE_CAT}")` }}
            ></div>
            <div className="absolute bottom-0 right-0 bg-accent-yellow p-1.5 rounded-full shadow-sm border-2 border-white">
              <span className="material-symbols-outlined text-[16px] text-[#151415]">edit</span>
            </div>
          </div>
          <div className="text-center">
            <p className="text-[#151415] dark:text-white text-2xl font-bold font-display">Luna</p>
            <p className="text-primary dark:text-primary/60 text-sm font-medium">3 years old • Siamese</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="flex gap-4 px-6 pb-6">
        <div className="flex-1 flex flex-col gap-1 rounded-xl p-5 bg-background-light dark:bg-neutral-800 border border-primary/20 soft-shadow">
          <p className="text-primary dark:text-primary/60 text-xs font-bold uppercase tracking-wider">Avg. Rate</p>
          <p className="text-[#151415] dark:text-white text-2xl font-bold font-display">22 <span className="text-sm font-normal text-primary">BPM</span></p>
          <div className="flex items-center gap-1 mt-1">
            <span className="material-symbols-outlined text-[14px] text-status-attention font-bold">trending_down</span>
            <p className="text-[#6da5b3] text-xs font-bold">-2%</p>
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-1 rounded-xl p-5 bg-background-light dark:bg-neutral-800 border border-primary/20 soft-shadow">
          <p className="text-primary dark:text-primary/60 text-xs font-bold uppercase tracking-wider">Total Checks</p>
          <p className="text-[#151415] dark:text-white text-2xl font-bold font-display">14</p>
          <p className="text-primary/40 text-xs font-medium mt-1">Last: 2h ago</p>
        </div>
      </div>

      {/* Weekly Trend Chart */}
      <div className="px-6 mb-8">
        <div className="bg-background-light dark:bg-neutral-800 rounded-xl p-6 border border-primary/20 soft-shadow">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-[#151415] dark:text-white text-base font-bold font-display">Weekly Trend</h3>
              <p className="text-primary text-xs font-medium">Oct 18 - Oct 24</p>
            </div>
            <span className="material-symbols-outlined text-primary">analytics</span>
          </div>
          <div className="h-32 w-full relative">
            <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 120 C 50 120, 80 40, 120 40 C 160 40, 200 130, 240 130 C 280 130, 320 20, 400 20" stroke="#cec9cf" strokeLinecap="round" strokeWidth="3"></path>
              <path d="M0 120 C 50 120, 80 40, 120 40 C 160 40, 200 130, 240 130 C 280 130, 320 20, 400 20 V 150 H 0 Z" fill="url(#grad)" opacity="0.2"></path>
              <defs>
                <linearGradient id="grad" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#cec9cf', stopOpacity: 1 }}></stop>
                  <stop offset="100%" style={{ stopColor: '#cec9cf', stopOpacity: 0 }}></stop>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="flex justify-between mt-4">
            <p className="text-primary text-[11px] font-bold">M</p>
            <p className="text-primary text-[11px] font-bold">T</p>
            <p className="text-primary text-[11px] font-bold underline decoration-accent-yellow decoration-2 underline-offset-4 text-[#151415] dark:text-white">W</p>
            <p className="text-primary text-[11px] font-bold">T</p>
            <p className="text-primary text-[11px] font-bold">F</p>
            <p className="text-primary text-[11px] font-bold">S</p>
            <p className="text-primary text-[11px] font-bold">S</p>
          </div>
        </div>
      </div>

      {/* History Timeline */}
      <div className="px-6 flex flex-col gap-4 mb-10">
        <h2 className="text-[#151415] dark:text-white text-lg font-bold font-display mb-2">History</h2>
        {MOCK_MEASUREMENTS.map((m, idx) => (
          <div key={m.id} className="relative pl-8 pb-8">
            {idx !== MOCK_MEASUREMENTS.length - 1 && (
              <div className="absolute left-[11px] top-2 bottom-0 w-[2px] bg-primary/20"></div>
            )}
            <div className={`absolute left-0 top-1.5 size-6 rounded-full ${idx === 0 ? 'bg-accent-yellow' : 'bg-primary/20'} border-4 border-white dark:border-background-dark shadow-sm z-10 flex items-center justify-center`}>
              <div className={`size-1.5 rounded-full ${idx === 0 ? 'bg-[#151415]' : 'bg-primary'}`}></div>
            </div>
            <div className="flex flex-col gap-3 p-4 rounded-xl bg-background-light dark:bg-neutral-800 border border-primary/10 soft-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[#151415] dark:text-white text-base font-bold font-display">{m.bpm} BPM</p>
                  <p className="text-primary text-xs font-medium">{m.date}</p>
                </div>
                <div className="px-3 py-1 bg-status-attention/30 rounded-full">
                  <p className="text-[#2D5A63] text-[11px] font-bold uppercase tracking-tight">{m.status}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryView;
