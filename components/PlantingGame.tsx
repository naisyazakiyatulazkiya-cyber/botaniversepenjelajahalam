
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Droplets, Sun, Sparkles, Sprout, Wind, 
  Trash2, Award, Info, Leaf, CloudRain, 
  CloudSun, Zap
} from 'lucide-react';

interface PlantState {
  type: string;
  stage: number; // 0: Biji, 1: Tunas, 2: Remaja, 3: Dewasa/Berbunga
  growth: number; // 0 - 100
  water: number; // 0 - 100
  nutrients: number; // 0 - 100
  lastUpdate: number;
}

const PLANT_TYPES = [
  { id: 'matahari', name: 'Bunga Matahari', color: 'text-yellow-500', icon: '🌻', difficulty: 'Mudah' },
  { id: 'mawar', name: 'Mawar Merah', color: 'text-red-500', icon: '🌹', difficulty: 'Sedang' },
  { id: 'lidahbuaya', name: 'Lidah Buaya', color: 'text-emerald-600', icon: '🌵', difficulty: 'Mudah' },
];

const PlantingGame: React.FC = () => {
  const [plant, setPlant] = useState<PlantState | null>(null);
  const [weather, setWeather] = useState<'Panas' | 'Hujan' | 'Berawan'>('Berawan');
  const [logs, setLogs] = useState<string[]>(["Selamat datang di Kebun Virtual Astro!"]);

  const addLog = (msg: string) => {
    setLogs(prev => [msg, ...prev].slice(0, 5));
  };

  // Weather System
  useEffect(() => {
    const interval = setInterval(() => {
      const types: Array<'Panas' | 'Hujan' | 'Berawan'> = ['Panas', 'Hujan', 'Berawan'];
      const newWeather = types[Math.floor(Math.random() * types.length)];
      setWeather(newWeather);
      addLog(`Cuaca berubah menjadi ${newWeather}.`);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  // Growth Logic
  useEffect(() => {
    if (!plant) return;

    const timer = setInterval(() => {
      setPlant(prev => {
        if (!prev) return null;
        
        // Water depletion
        let waterLoss = weather === 'Panas' ? 1.5 : weather === 'Hujan' ? -1 : 0.5;
        let newWater = Math.max(0, Math.min(100, prev.water - waterLoss));
        
        // Nutrients depletion
        let newNutrients = Math.max(0, prev.nutrients - 0.2);
        
        // Growth calculation
        let growthGain = 0;
        if (newWater > 20 && newWater < 80 && newNutrients > 20) {
          growthGain = 0.5;
        }

        let newGrowth = Math.min(100, prev.growth + growthGain);
        let newStage = prev.stage;
        
        if (newGrowth > 75) newStage = 3;
        else if (newGrowth > 40) newStage = 2;
        else if (newGrowth > 10) newStage = 1;

        if (newGrowth >= 100 && prev.growth < 100) {
            addLog("Selamat! Tanamanmu telah tumbuh sempurna! 🎊");
        }

        return {
          ...prev,
          water: newWater,
          nutrients: newNutrients,
          growth: newGrowth,
          stage: newStage
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [plant, weather]);

  const plantSeed = (type: string) => {
    setPlant({
      type,
      stage: 0,
      growth: 0,
      water: 50,
      nutrients: 60,
      lastUpdate: Date.now()
    });
    addLog(`Menanam benih ${type}...`);
  };

  const waterPlant = () => {
    if (!plant) return;
    setPlant(prev => prev ? ({ ...prev, water: Math.min(100, prev.water + 25) }) : null);
    addLog("Menyiram tanaman 💧");
  };

  const feedPlant = () => {
    if (!plant) return;
    setPlant(prev => prev ? ({ ...prev, nutrients: Math.min(100, prev.nutrients + 30) }) : null);
    addLog("Memberi pupuk organik ✨");
  };

  const resetGarden = () => {
    setPlant(null);
    setLogs(["Kebun telah dibersihkan. Siap menanam kembali!"]);
  };

  return (
    <div className="container mx-auto px-5 pt-32 pb-20 relative z-10 max-w-4xl">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10 border-b border-emerald-100 pb-8">
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-600 font-black uppercase tracking-[0.2em] text-[10px]">
             <Zap size={14} /> <span>Simulasi Real-Time</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-emerald-950 tracking-tighter">Kebun Virtual Astro</h2>
          <p className="text-emerald-900/60 font-bold text-sm">Praktekkan ilmu merawat tanaman secara langsung.</p>
        </div>

        <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black shadow-lg transition-all ${
          weather === 'Panas' ? 'bg-orange-500 text-white' : 
          weather === 'Hujan' ? 'bg-blue-600 text-white' : 'bg-emerald-100 text-emerald-800'
        }`}>
          {weather === 'Panas' ? <CloudSun size={20} /> : weather === 'Hujan' ? <CloudRain size={20} /> : <Wind size={20} />}
          <span className="text-sm">Cuaca: {weather}</span>
        </div>
      </div>

      {!plant ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in zoom-in duration-500">
          {PLANT_TYPES.map(p => (
            <div key={p.id} className="group glass p-8 rounded-[2.5rem] border-2 border-white hover:border-emerald-500 transition-all cursor-pointer flex flex-col items-center text-center space-y-4" onClick={() => plantSeed(p.name)}>
              <div className="text-6xl group-hover:scale-125 transition-transform duration-500">{p.icon}</div>
              <div>
                <h3 className="text-xl font-black text-emerald-950">{p.name}</h3>
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mt-1">Kesulitan: {p.difficulty}</p>
              </div>
              <button className="w-full py-3 bg-emerald-900 text-white rounded-xl font-black text-xs group-hover:bg-emerald-700 transition-colors">Tanam Benih</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Main Simulation View */}
          <div className="md:col-span-8 glass rounded-[3rem] p-10 border-2 border-white shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
            <div className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full text-emerald-800 font-bold text-xs border border-emerald-100">
               <Leaf size={14} /> {plant.type}
            </div>

            {/* Plant Visualization */}
            <div className="relative mt-10">
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-8 bg-emerald-950/10 rounded-[100%] blur-xl"></div>
              <div className={`text-9xl md:text-[10rem] transition-all duration-1000 transform ${plant.water < 20 ? 'grayscale scale-90 rotate-12 opacity-50' : 'scale-110'}`}>
                {plant.stage === 0 && '🌰'}
                {plant.stage === 1 && '🌱'}
                {plant.stage === 2 && '🌿'}
                {plant.stage === 3 && (plant.type.includes('Matahari') ? '🌻' : plant.type.includes('Mawar') ? '🌹' : '🌵')}
              </div>
              {plant.growth >= 100 && (
                <div className="absolute -top-10 -right-10 animate-bounce">
                  <Award className="text-yellow-500" size={48} />
                </div>
              )}
            </div>

            {/* Stats Bars */}
            <div className="w-full mt-16 space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-black uppercase text-emerald-950">
                  <span>Progress Tumbuh</span>
                  <span>{Math.round(plant.growth)}%</span>
                </div>
                <div className="h-3 bg-emerald-100 rounded-full overflow-hidden border border-white">
                  <div className="h-full bg-emerald-600 transition-all duration-500" style={{ width: `${plant.growth}%` }}></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-black uppercase text-blue-800">
                    <span>Kadar Air</span>
                    <span>{Math.round(plant.water)}%</span>
                  </div>
                  <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
                    <div className={`h-full transition-all ${plant.water < 25 ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}`} style={{ width: `${plant.water}%` }}></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-black uppercase text-amber-800">
                    <span>Nutrisi Tanah</span>
                    <span>{Math.round(plant.nutrients)}%</span>
                  </div>
                  <div className="h-2 bg-amber-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 transition-all" style={{ width: `${plant.nutrients}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls & Logs */}
          <div className="md:col-span-4 space-y-6">
            <div className="glass rounded-[2rem] p-6 border-2 border-white space-y-4 shadow-xl">
               <h4 className="text-sm font-black text-emerald-950 uppercase tracking-widest border-b border-emerald-50 pb-3">Tindakan</h4>
               <div className="grid grid-cols-1 gap-3">
                 <button onClick={waterPlant} className="flex items-center gap-3 w-full p-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all active:scale-95 shadow-lg shadow-blue-200">
                   <Droplets size={18} /> Siram Air
                 </button>
                 <button onClick={feedPlant} className="flex items-center gap-3 w-full p-4 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-500 transition-all active:scale-95 shadow-lg shadow-amber-200">
                   <Sparkles size={18} /> Beri Pupuk
                 </button>
                 <button onClick={resetGarden} className="flex items-center gap-3 w-full p-4 bg-rose-50 text-rose-600 rounded-xl font-bold hover:bg-rose-100 transition-all border border-rose-100">
                   <Trash2 size={18} /> Cabut Tanaman
                 </button>
               </div>
            </div>

            <div className="glass rounded-[2rem] p-6 border-2 border-white space-y-4 shadow-xl">
               <h4 className="text-sm font-black text-emerald-950 uppercase tracking-widest border-b border-emerald-50 pb-3">Jurnal Kebun</h4>
               <div className="space-y-3">
                 {logs.map((log, i) => (
                   <div key={i} className="flex gap-3 text-xs font-bold text-emerald-900/60 leading-tight">
                     <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0 mt-1"></div>
                     <p>{log}</p>
                   </div>
                 ))}
               </div>
            </div>

            <div className="p-6 bg-emerald-950 text-white rounded-[2rem] shadow-xl relative overflow-hidden">
               <Info size={16} className="absolute top-4 right-4 text-emerald-400" />
               <h5 className="text-[10px] font-black uppercase text-emerald-400 tracking-[0.2em] mb-2">Tips Astro</h5>
               <p className="text-[11px] font-bold leading-relaxed opacity-80">Jaga air di antara 30-70% untuk pertumbuhan maksimal. Terlalu banyak air saat hujan bisa merusak akar!</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlantingGame;
