
import React, { useState } from 'react';
import { 
  Search, Loader2, Sun, Trees, Droplets, History, Globe2, 
  Hand, ShieldAlert, Zap, Sparkle, Flower2
} from 'lucide-react';
import { fetchPlantData } from '../services/gemini';
import { PlantInfo } from '../types';

const plantCache = new Map<string, PlantInfo>();

const PlantEncyclopedia: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [plant, setPlant] = useState<PlantInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    if (plantCache.has(query)) {
      setPlant(plantCache.get(query)!);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await fetchPlantData(searchQuery);
      if (data) {
        plantCache.set(query, data);
        setPlant(data);
      } else {
        setError("Maaf, tanaman tidak ditemukan di katalog kami.");
      }
    } catch (err) {
      setError("Ups! Ada kendala jaringan. Coba lagi nanti.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-5 pt-32 md:pt-48 pb-24 relative z-10">
      <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24 space-y-6 md:space-y-10 animate__animated animate__fadeIn">
        <h2 className="text-5xl md:text-7xl font-black text-emerald-950 tracking-tight leading-none">Encyclopedia</h2>
        <p className="text-emerald-900 font-bold text-lg md:text-xl max-w-2xl mx-auto px-4">
          Temukan sejarah, cara merawat, dan rahasia tanaman di kebun digital kami.
        </p>
        
        <form onSubmit={handleSearch} className="relative group px-2">
          <div className="absolute -inset-2 bg-emerald-400/20 rounded-[2.5rem] blur opacity-40 group-hover:opacity-60 transition duration-1000"></div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari tanaman... (Mawar, Melati)"
            className="relative w-full px-6 md:px-10 py-6 md:py-8 rounded-[2rem] bg-white border-2 border-emerald-100 outline-none text-xl md:text-2xl text-emerald-950 font-bold transition-all shadow-xl focus:border-emerald-500 placeholder:text-emerald-900/40"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-4 md:right-5 top-2.5 md:top-4 bottom-2.5 md:bottom-4 px-6 md:px-10 bg-emerald-700 hover:bg-emerald-600 text-white rounded-[1.5rem] font-black flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Search size={24} />}
            <span className="hidden sm:inline">Cari</span>
          </button>
        </form>
        {error && <p className="text-rose-600 font-extrabold bg-white/90 inline-block px-6 py-2 rounded-full border-2 border-rose-100 shadow-sm">{error}</p>}
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <Flower2 className="text-emerald-600 animate-spin" size={60} />
          <p className="mt-8 text-emerald-800 font-black uppercase tracking-widest text-sm">Menelusuri Kebun...</p>
        </div>
      )}

      {plant && !loading && (
        <div className="animate__animated animate__fadeInUp grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
          
          {/* Identity Card */}
          <div className="md:col-span-8 glass rounded-[3rem] p-8 md:p-14 border-2 border-white shadow-2xl relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-600 p-2.5 rounded-xl text-white shadow-lg">
                  <Sparkle size={20} />
                </div>
                <span className="text-[10px] md:text-xs font-black tracking-widest uppercase text-emerald-700">Official Garden File</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-emerald-950 leading-none tracking-tighter">{plant.name}</h1>
              <p className="text-2xl md:text-4xl font-serif italic text-emerald-600/90">{plant.scientificName}</p>
              
              <div className="flex flex-wrap gap-3 pt-4">
                <span className="px-5 py-2 bg-emerald-50 rounded-full text-xs font-bold border border-emerald-100 text-emerald-800">Fam: {plant.family}</span>
                <span className="px-5 py-2 bg-emerald-700 text-white rounded-full text-xs font-bold shadow-md">{plant.bestSeason}</span>
              </div>

              <div className="pt-8">
                <h4 className="text-sm font-black uppercase text-emerald-800/40 tracking-[0.3em] mb-4">Tentang Tanaman</h4>
                <p className="text-xl md:text-2xl text-emerald-950 leading-relaxed font-bold">{plant.description}</p>
              </div>
            </div>
          </div>

          {/* Care Essentials - High Contrast */}
          <div className="md:col-span-4 glass rounded-[3rem] p-8 md:p-12 border-2 border-white bg-emerald-50/20">
            <h3 className="text-2xl font-black text-emerald-950 mb-10 flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                <Sun size={24} />
              </div>
              Cara Merawat
            </h3>
            <div className="space-y-8 md:space-y-12">
              {[
                { icon: <Sun />, label: "Cahaya", value: plant.careInstructions.light, color: "text-amber-600" },
                { icon: <Droplets />, label: "Air", value: plant.careInstructions.water, color: "text-blue-600" },
                { icon: <Trees />, label: "Tanah", value: plant.careInstructions.soil, color: "text-emerald-700" }
              ].map((item, i) => (
                <div key={i} className="flex gap-5 md:gap-8 items-start">
                  <div className={`${item.color} mt-1`}>{React.cloneElement(item.icon as React.ReactElement<any>, { size: 28 })}</div>
                  <div>
                    <p className="text-[10px] md:text-xs font-black uppercase tracking-widest text-emerald-800/50 mb-1">{item.label}</p>
                    <p className="text-emerald-950 text-base md:text-lg font-bold leading-tight">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* History Section */}
          <div className="md:col-span-12 glass rounded-[3rem] p-8 md:p-14 border-2 border-white bento-card">
            <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-black text-emerald-950 mb-6 flex items-center gap-4">
                  <History className="text-emerald-600" size={32} /> Lore & Asal Usul
                </h3>
                <p className="text-lg md:text-2xl text-emerald-900 leading-relaxed italic font-semibold">{plant.history}</p>
              </div>
              <div className="flex-1 md:border-l border-emerald-100 md:pl-16">
                <h3 className="text-2xl md:text-3xl font-black text-emerald-950 mb-6 flex items-center gap-4">
                  <Globe2 className="text-rose-500" size={32} /> Budaya & Simbol
                </h3>
                <p className="text-lg md:text-2xl text-emerald-900 font-serif leading-relaxed italic">"{plant.symbolism}"</p>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default PlantEncyclopedia;
