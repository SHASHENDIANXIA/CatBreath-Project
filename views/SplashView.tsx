
import React, { useEffect } from 'react';

const SplashView: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-between p-8 bg-background-light dark:bg-background-dark overflow-hidden">
      <div className="h-10 w-full"></div>
      
      <div className="flex flex-col items-center justify-center w-full max-w-sm">
        <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
          <svg className="w-full h-full text-primary" fill="none" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d="M60 80 L80 40 L100 80" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
            <path d="M100 80 L120 40 L140 80" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
            <path d="M50 150 C50 100, 150 100, 150 150" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5"></path>
            <path d="M40 160 Q70 140, 100 160 T160 160" fill="none" opacity="0.8" stroke="#FBF4D8" strokeLinecap="round" strokeWidth="4"></path>
            <path d="M30 160 Q65 130, 100 160 T170 160" fill="none" opacity="0.4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5"></path>
          </svg>
          <div className="absolute -z-10 w-32 h-32 bg-accent-yellow/30 rounded-full blur-3xl"></div>
        </div>

        <div className="text-center">
          <h1 className="text-[#151415] dark:text-white tracking-[0.1em] text-[36px] font-bold leading-tight uppercase">
            CatBreath
          </h1>
          <div className="h-1 w-12 bg-accent-yellow mx-auto mt-2 rounded-full"></div>
          <p className="text-primary dark:text-primary/80 text-[15px] font-medium leading-relaxed pt-6 px-8 text-center max-w-[280px]">
            Read your cat's health through breath
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 pb-10">
        <div className="flex items-center gap-2 opacity-60">
          <span className="material-symbols-outlined text-[18px] text-primary">verified_user</span>
          <p className="text-primary dark:text-primary/60 text-xs font-semibold tracking-widest uppercase">
            Trusted Veterinary Care
          </p>
        </div>
        <p className="text-primary/40 dark:text-primary/20 text-[10px] font-normal mt-4">v2.4.0</p>
      </div>

      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/5 rounded-full blur-[80px]"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-accent-yellow/10 rounded-full blur-[80px]"></div>
    </div>
  );
};

export default SplashView;
