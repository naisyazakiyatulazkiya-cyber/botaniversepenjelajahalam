
import React from 'react';
import { Trees, Search, BrainCircuit, Home, Map as MapIcon, Sparkles, Gamepad2 } from 'lucide-react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'encyclopedia', label: 'Kebun', icon: Search },
    { id: 'map', label: 'Peta', icon: MapIcon },
    { id: 'game', label: 'Main', icon: Gamepad2 },
    { id: 'assistant', label: 'Tanya Pakar', icon: Sparkles },
    { id: 'quiz', label: 'Kuis', icon: BrainCircuit },
  ];

  return (
    <div className="fixed top-4 md:top-8 left-0 right-0 z-[100] px-3 md:px-6 pointer-events-none">
      <header className="max-w-fit mx-auto glass rounded-[1.5rem] md:rounded-[2.5rem] px-4 md:px-10 py-3 md:py-4 flex items-center gap-4 md:gap-8 pointer-events-auto border-2 border-white shadow-2xl">
        <div 
          className="flex items-center gap-3 md:gap-5 cursor-pointer group pr-4 md:pr-8 border-r border-emerald-100"
          onClick={() => setView('home')}
        >
          <div className="bg-emerald-700 p-2 md:p-3 rounded-xl md:rounded-2xl text-white shadow-xl group-hover:rotate-12 transition-transform">
            <Trees size={20} />
          </div>
          <h1 className="text-lg md:text-2xl font-black text-emerald-950 tracking-tighter hidden xs:block">
            Botani<span className="text-emerald-600">Verse</span>
          </h1>
        </div>

        <nav className="flex items-center gap-1 md:gap-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id as AppView)}
                className={`relative flex items-center gap-2 md:gap-3 px-4 md:px-5 py-2 md:py-4 rounded-xl md:rounded-2xl text-xs md:text-base font-black transition-all duration-300 ${
                  isActive 
                    ? 'bg-emerald-700 text-white shadow-lg' 
                    : 'text-emerald-900 hover:text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                <Icon size={18} />
                <span className="hidden lg:inline">{item.label}</span>
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full"></div>
                )}
              </button>
            );
          })}
        </nav>
      </header>
    </div>
  );
};

export default Header;
