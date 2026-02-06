
import React from 'react';
import { ArrowRight, Trees, Map as MapIcon, Sparkles } from 'lucide-react';

interface HomeProps {
  onExplore: () => void;
  onOpenMap: () => void;
}

const Home: React.FC<HomeProps> = ({ onExplore, onOpenMap }) => {
  return (
    <div className="relative pt-32 md:pt-48 pb-20 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} className="text-emerald-500" />
              <span>Edukasi Flora Digital</span>
            </div>
            
            <h2 className="text-5xl md:text-8xl font-black text-emerald-950 leading-[0.9] tracking-tighter">
              Berdamai <br /> 
              <span className="text-emerald-600">dengan Alam.</span>
            </h2>
            
            <p className="text-lg md:text-xl text-emerald-900/80 max-w-xl leading-relaxed font-medium">
              Pelajari sains di balik setiap helai daun. Jelajahi ensiklopedia interaktif kami dengan tampilan yang segar dan nyaman di mata.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={onExplore}
                className="px-8 py-4 bg-emerald-700 hover:bg-emerald-600 text-white rounded-2xl font-bold shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95"
              >
                Mulai Eksplorasi
                <ArrowRight size={20} />
              </button>
              <button 
                onClick={onOpenMap}
                className="px-8 py-4 bg-white/50 border-2 border-emerald-100 hover:bg-white text-emerald-900 rounded-2xl font-bold shadow-sm transition-all flex items-center justify-center gap-3 active:scale-95"
              >
                <MapIcon size={20} />
                Peta Kebun
              </button>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md lg:max-w-none">
            <div className="relative glass p-3 rounded-[3rem] shadow-2xl rotate-2">
              <img 
                src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80" 
                alt="Garden" 
                className="w-full aspect-square object-cover rounded-[2.5rem]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-emerald-50 hidden md:block">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700">
                       <Trees />
                    </div>
                    <div>
                       <p className="text-xs font-bold text-emerald-500 uppercase">Koleksi</p>
                       <p className="text-2xl font-black text-emerald-900">1,240+</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
