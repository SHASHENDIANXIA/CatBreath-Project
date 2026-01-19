
import React, { useState } from 'react';
import Layout from './components/Layout';
import BottomNav from './components/BottomNav';
import SplashView from './views/SplashView';
import DashboardView from './views/DashboardView';
import CameraView from './views/CameraView';
import ResultView from './views/ResultView';
import HistoryView from './views/HistoryView';
import { ViewType, Measurement, HealthStatus } from './types';
import { analyzeBreathing } from './services/geminiService';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('splash');
  const [lastMeasurement, setLastMeasurement] = useState<Partial<Measurement> | null>(null);

  const handleCapture = async (base64: string) => {
    const analysis = await analyzeBreathing(base64);
    setLastMeasurement({
      bpm: analysis.bpm,
      status: analysis.status,
      note: analysis.reasoning,
      date: new Date().toLocaleString([], { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      state: 'Resting'
    });
    setCurrentView('result');
  };

  const renderView = () => {
    switch (currentView) {
      case 'splash':
        return <SplashView onComplete={() => setCurrentView('dashboard')} />;
      case 'dashboard':
        return <DashboardView />;
      case 'camera':
        return (
          <CameraView 
            onBack={() => setCurrentView('dashboard')} 
            onCapture={handleCapture}
          />
        );
      case 'result':
        return (
          <ResultView 
            result={lastMeasurement || {}} 
            onHistory={() => setCurrentView('history')}
            onBack={() => setCurrentView('dashboard')}
          />
        );
      case 'history':
        return <HistoryView />;
      default:
        return <DashboardView />;
    }
  };

  const showNav = ['dashboard', 'history'].includes(currentView);

  return (
    <Layout showNav={showNav}>
      {renderView()}
      {showNav && (
        <BottomNav 
          activeView={currentView} 
          onViewChange={setCurrentView}
          onCameraClick={() => setCurrentView('camera')}
        />
      )}
    </Layout>
  );
};

export default App;
