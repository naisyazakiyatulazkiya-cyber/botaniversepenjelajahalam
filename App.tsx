
import React, { useState, useTransition } from 'react';
import { AppView } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import PlantEncyclopedia from './components/PlantEncyclopedia';
import PlantQuiz from './components/PlantQuiz';
import GardenMap from './components/GardenMap';
import PlantAssistant from './components/PlantAssistant';
import PlantingGame from './components/PlantingGame';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [isPending, startTransition] = useTransition();

  const handleSetView = (view: AppView) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    startTransition(() => {
      setCurrentView(view);
    });
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <Home 
            onExplore={() => handleSetView('encyclopedia')} 
            onOpenMap={() => handleSetView('map')}
          />
        );
      case 'encyclopedia':
        return <PlantEncyclopedia />;
      case 'quiz':
        return <PlantQuiz />;
      case 'map':
        return <GardenMap />;
      case 'game':
        return <PlantingGame />;
      case 'assistant':
        return <PlantAssistant />;
      default:
        return <Home onExplore={() => handleSetView('encyclopedia')} onOpenMap={() => handleSetView('map')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent selection:bg-emerald-200 selection:text-emerald-900">
      <Header currentView={currentView} setView={handleSetView} />
      <main className={`flex-grow transition-all duration-500 ${isPending ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
        <div className="animate-in fade-in duration-700">
          {renderView()}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
