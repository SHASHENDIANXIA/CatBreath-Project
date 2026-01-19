
import React from 'react';
import { IMAGES } from '../constants';

const DashboardView: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Top Navigation */}
      <nav className="flex items-center bg-background-light dark:bg-background-dark p-6 justify-between">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/20">
          <span className="material-symbols-outlined text-[#151415] dark:text-white">menu</span>
        </div>
        <h2 className="text-[#151415] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center font-display">Health Dashboard</h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex items-center justify-center rounded-full size-10 bg-primary/20 text-[#151415] dark:text-white">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </nav>

      {/* Profile Header */}
      <header className="px-6 py-4">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div 
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-24 w-24 border-4 border-primary/10"
              style={{ backgroundImage: `url("${IMAGES.LUNA_PORTRAIT}")` }}
            ></div>
            <div className="absolute bottom-1 right-1 bg-green-400 size-4 rounded-full border-2 border-white"></div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-[#151415] dark:text-white text-2xl font-bold tracking-tight">Luna</h1>
            <p className="text-[#747075] dark:text-gray-400 text-sm font-medium">3 years old • Healthy weight</p>
            <p className="text-primary font-semibold text-sm mt-1">Good Morning, Owner</p>
          </div>
        </div>
      </header>

      {/* Last Measurement Card */}
      <section className="px-6 py-4">
        <div className="bg-primary/10 dark:bg-primary/5 rounded-xl p-6 border border-primary/20 soft-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[#151415] dark:text-white text-lg font-bold leading-tight">Last Measurement</p>
              <p className="text-[#747075] dark:text-gray-400 text-sm">Recorded 2 hours ago</p>
            </div>
            <span className="material-symbols-outlined text-primary text-3xl">show_chart</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-[#151415] dark:text-white">19</span>
            <span className="text-lg font-medium text-[#747075] dark:text-gray-400">bpm</span>
            <span className="ml-auto px-3 py-1 bg-white dark:bg-background-dark rounded-full text-xs font-bold text-primary border border-primary/20">NORMAL</span>
          </div>
        </div>
      </section>

      {/* Reference Section Header */}
      <div className="px-6 pt-6 pb-2">
        <h3 className="text-[#151415] dark:text-white text-lg font-bold leading-tight tracking-tight">Respiratory Reference</h3>
        <p className="text-[#747075] dark:text-gray-400 text-xs mt-1">Breaths per minute while resting</p>
      </div>

      {/* Status Grid */}
      <div className="grid grid-cols-2 gap-4 px-6 py-4">
        <div className="flex flex-col gap-3 rounded-xl border border-primary/10 bg-background-light dark:bg-background-dark p-5 soft-shadow">
          <div className="size-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary">check_circle</span>
          </div>
          <div>
            <h2 className="text-[#151415] dark:text-white text-xl font-bold">18–22</h2>
            <p className="text-[#747075] dark:text-gray-400 text-xs font-medium uppercase tracking-wider">Normal</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-status-alert/30 bg-background-light dark:bg-background-dark p-5 soft-shadow">
          <div className="size-10 rounded-lg bg-status-alert/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-status-alert" style={{ color: '#d1a68a' }}>trending_up</span>
          </div>
          <div>
            <h2 className="text-[#151415] dark:text-white text-xl font-bold">23–25</h2>
            <p className="text-[#747075] dark:text-gray-400 text-xs font-medium uppercase tracking-wider">Slightly High</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-status-alert/50 bg-status-alert/5 dark:bg-background-dark p-5 soft-shadow">
          <div className="size-10 rounded-lg bg-status-alert/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-status-alert" style={{ color: '#e09463' }}>warning</span>
          </div>
          <div>
            <h2 className="text-[#151415] dark:text-white text-xl font-bold">25–30</h2>
            <p className="text-[#747075] dark:text-gray-400 text-xs font-medium uppercase tracking-wider">Alert</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-status-attention/50 bg-status-attention/5 dark:bg-background-dark p-5 soft-shadow">
          <div className="size-10 rounded-lg bg-status-attention/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-status-attention" style={{ color: '#6da5b3' }}>emergency</span>
          </div>
          <div>
            <h2 className="text-[#151415] dark:text-white text-xl font-bold">≥30</h2>
            <p className="text-[#747075] dark:text-gray-400 text-xs font-medium uppercase tracking-wider">Attention</p>
          </div>
        </div>
      </div>

      <div className="px-10 py-6 text-center">
        <p className="text-[#747075] dark:text-gray-500 text-xs leading-relaxed italic">
          "Ensure your cat is resting or sleeping for the most accurate measurement."
        </p>
      </div>
    </div>
  );
};

export default DashboardView;
