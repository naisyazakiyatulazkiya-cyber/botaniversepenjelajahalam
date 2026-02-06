
import React, { useState, useMemo } from 'react';
import { 
  MapPin, Info, Globe2, Compass, ArrowRight, Flower2, 
  Trees, Landmark, ChevronLeft, Map as MapIcon, 
  Flag, BookOpen, Search, History, ScrollText
} from 'lucide-react';

interface GardenDetail {
  id: string;
  name: string;
  location: string;
  province: string;
  established: string;
  specialty: string;
  history: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  type: 'Kebun Raya' | 'Perkebunan' | 'Taman Botani';
}

const indonesianGardens: GardenDetail[] = [
  // --- ACEH (1) ---
  {
    id: 'aceh-1',
    name: 'Perkebunan Kopi Gayo',
    location: 'Takengon, Aceh Tengah',
    province: 'Aceh',
    established: '1908',
    specialty: 'Kopi Arabika Organik',
    history: 'Awalnya diperkenalkan oleh pemerintah kolonial Belanda, perkebunan kopi di tanah Gayo berkembang pesat karena ketinggian dan kesuburan tanahnya. Kini, kopi Gayo telah mendapatkan sertifikasi indikasi geografis dan menjadi salah satu komoditas kopi arabika terbaik di pasar dunia.',
    description: 'Dataran tinggi yang sejuk dengan tanah vulkanis subur, menghasilkan aroma kopi yang kuat dengan tingkat keasaman yang rendah.',
    icon: <Compass />,
    color: 'bg-amber-800',
    type: 'Perkebunan'
  },
  {
    id: 'aceh-2',
    name: 'Kebun Raya Jantho',
    location: 'Aceh Besar',
    province: 'Aceh',
    established: '2015',
    specialty: 'Flora Endemik Sumatera',
    history: 'Didirikan sebagai respon atas degradasi hutan di Sumatera. Fokus utamanya adalah menyelamatkan spesies tanaman hutan hujan Aceh yang terancam punah dan menjadi laboratorium hidup bagi peneliti lokal.',
    description: 'Pusat konservasi yang melindungi ribuan spesies tanaman kayu dan tanaman obat tradisional Aceh.',
    icon: <Trees />,
    color: 'bg-emerald-600',
    type: 'Kebun Raya'
  },
  // --- SUMATERA UTARA (2) ---
  {
    id: 'sumut-1',
    name: 'Perkebunan Teh Sidamanik',
    location: 'Simalungun',
    province: 'Sumatera Utara',
    established: '1926',
    specialty: 'Teh Hitam (Bah Butong)',
    history: 'Didirikan oleh Handelsvereniging Amsterdam (HVA) dari Belanda. Kualitas teh Sidamanik sudah dikenal di pasar Eropa sejak awal abad ke-20 karena karakteristik tanah vulkanis Danau Toba.',
    description: 'Salah satu kebun teh terluas di Sumatera dengan pemandangan pegunungan yang ikonik.',
    icon: <Flower2 />,
    color: 'bg-emerald-700',
    type: 'Perkebunan'
  },
  {
    id: 'sumut-2',
    name: 'Kebun Raya Sibolangit',
    location: 'Deli Serdang',
    province: 'Sumatera Utara',
    established: '1914',
    specialty: 'Tanaman Tropis Dataran Rendah',
    history: 'Awalnya merupakan taman percobaan botani yang dibangun sebagai cabang dari Kebun Raya Bogor untuk meneliti flora khas Sumatera bagian utara.',
    description: 'Kawasan hutan lindung yang menyimpan koleksi pohon-pohon raksasa berusia ratusan tahun.',
    icon: <Trees />,
    color: 'bg-teal-600',
    type: 'Kebun Raya'
  },
  // --- RIAU (4) ---
  {
    id: 'riau-1',
    name: 'Perkebunan Sawit Kampar',
    location: 'Kabupaten Kampar',
    province: 'Riau',
    established: '1980',
    specialty: 'Minyak Sawit (CPO)',
    history: 'Sejarah kelapa sawit di Riau dimulai dari program transmigrasi besar-besaran yang mengubah lanskap ekonomi wilayah ini menjadi penghasil sawit terbesar di Indonesia.',
    description: 'Hamparan perkebunan sawit yang menjadi tulang punggung ekonomi nasional di sektor non-migas.',
    icon: <Landmark />,
    color: 'bg-green-700',
    type: 'Perkebunan'
  },
  // --- JAMBI (6) ---
  {
    id: 'jambi-1',
    name: 'Perkebunan Teh Kayu Aro',
    location: 'Kaki Gunung Kerinci',
    province: 'Jambi',
    established: '1925',
    specialty: 'Teh Putih Premium',
    history: 'Merupakan perkebunan teh tertinggi kedua di dunia (1.600 mdpl). Teh Kayu Aro pernah menjadi favorit keluarga kerajaan Belanda karena aromanya yang sangat kuat dan khas.',
    description: 'Terkenal dengan pengolahan teh ortodoks yang mempertahankan cita rasa alami pegunungan.',
    icon: <Flower2 />,
    color: 'bg-emerald-800',
    type: 'Perkebunan'
  },
  // --- JAWA BARAT (13) ---
  {
    id: 'jabar-1',
    name: 'Kebun Raya Bogor',
    location: 'Kota Bogor',
    province: 'Jawa Barat',
    established: '1817',
    specialty: 'Bunga Bangkai & Pohon Tropis',
    history: 'Didirikan oleh Caspar Georg Karl Reinwardt. Tempat ini adalah institusi botani tertua di Asia Tenggara yang menjadi pusat riset pertanian dunia pada abad ke-19.',
    description: 'Ikon botani nasional yang menyimpan lebih dari 15.000 spesies koleksi pohon dan tumbuhan.',
    icon: <Landmark />,
    color: 'bg-emerald-600',
    type: 'Kebun Raya'
  },
  {
    id: 'jabar-2',
    name: 'Perkebunan Kina Lembang',
    location: 'Lembang',
    province: 'Jawa Barat',
    established: '1854',
    specialty: 'Pohon Kina (Cinchona)',
    history: 'Jawa Barat pernah menguasai 90% pasokan kina dunia. Bibit kina pertama kali dibawa oleh Franz Wilhelm Junghuhn dan dibudidayakan di Lembang untuk memerangi epidemi malaria global.',
    description: 'Kawasan bersejarah yang menjadi saksi bisu kejayaan industri farmasi alami Indonesia.',
    icon: <Trees />,
    color: 'bg-green-800',
    type: 'Perkebunan'
  },
  // --- JAWA TENGAH (14) ---
  {
    id: 'jateng-1',
    name: 'Perkebunan Tembakau Temanggung',
    location: 'Lereng Gunung Sumbing',
    province: 'Jawa Tengah',
    established: '1800-an',
    specialty: 'Tembakau Srintil',
    history: 'Dikenal sebagai emas hijau. Tembakau Temanggung memiliki kualitas unik yang tidak bisa ditemukan di daerah lain karena faktor tanah dan embun upas yang terjadi di lereng gunung.',
    description: 'Sentra tembakau kualitas premium dengan metode pengolahan tradisional yang sangat teliti.',
    icon: <Compass />,
    color: 'bg-orange-700',
    type: 'Perkebunan'
  },
  // --- BALI (17) ---
  {
    id: 'bali-1',
    name: 'Kebun Raya Bali (Eka Karya)',
    location: 'Bedugul',
    province: 'Bali',
    established: '1959',
    specialty: 'Begonia & Anggrek Hutan',
    history: 'Merupakan kebun raya pertama yang didirikan oleh putra bangsa Indonesia. Kebun ini khusus mengoleksi tanaman yang berkaitan dengan adat dan ritual Hindu-Bali.',
    description: 'Berada di ketinggian yang sejuk, menjadi rumah bagi koleksi begonia terbesar di dunia.',
    icon: <Flower2 />,
    color: 'bg-rose-600',
    type: 'Kebun Raya'
  },
  // --- MALUKU (31) ---
  {
    id: 'maluku-1',
    name: 'Perkebunan Pala Banda',
    location: 'Kepulauan Banda',
    province: 'Maluku',
    established: 'Abad ke-15',
    specialty: 'Rempah Pala (Nutmeg)',
    history: 'Inilah pusat sejarah perdagangan dunia. Kepulauan Banda adalah satu-satunya sumber pala di dunia pada masa lampau, yang memicu penjelajahan samudra oleh bangsa Eropa.',
    description: 'Kawasan warisan dunia yang menyimpan pohon-pohon pala kuno yang telah dipanen selama ratusan tahun.',
    icon: <Compass />,
    color: 'bg-amber-700',
    type: 'Perkebunan'
  },
  // --- PAPUA (34) ---
  {
    id: 'papua-1',
    name: 'Kebun Sagu Sentani',
    location: 'Jayapura',
    province: 'Papua',
    established: 'Tradisional',
    specialty: 'Pohon Sagu (Metroxylon sagu)',
    history: 'Sagu telah menjadi identitas budaya dan ketahanan pangan masyarakat Papua selama ribuan tahun. Budidaya sagu di sini masih mempertahankan kearifan lokal dalam menjaga ekosistem rawa.',
    description: 'Hutan sagu alami yang dikelola masyarakat sebagai sumber pangan dan bahan industri kreatif.',
    icon: <Trees />,
    color: 'bg-emerald-900',
    type: 'Perkebunan'
  }
];

const allProvinces = [
  "Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau", "Jambi", 
  "Bengkulu", "Sumatera Selatan", "Kepulauan Bangka Belitung", "Lampung", 
  "Banten", "DKI Jakarta", "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", 
  "Jawa Timur", "Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur", 
  "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur", 
  "Kalimantan Utara", "Sulawesi Utara", "Gorontalo", "Sulawesi Tengah", 
  "Sulawesi Barat", "Sulawesi Selatan", "Sulawesi Tenggara", "Maluku", 
  "Maluku Utara", "Papua Barat", "Papua", "Papua Tengah", 
  "Papua Pegunungan", "Papua Selatan", "Papua Barat Daya"
];

const GardenMap: React.FC = () => {
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [selectedGarden, setSelectedGarden] = useState<GardenDetail | null>(null);
  const [showAtlas, setShowAtlas] = useState(false);

  const filteredGardens = useMemo(() => {
    return indonesianGardens.filter(g => g.province === selectedProvince);
  }, [selectedProvince]);

  if (!showAtlas) {
    return (
      <div className="container mx-auto px-6 pt-32 pb-20 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="relative group cursor-pointer text-center space-y-8" onClick={() => setShowAtlas(true)}>
          <div className="relative glass p-10 md:p-14 rounded-[3.5rem] border-2 border-white shadow-2xl space-y-8 max-w-2xl transform group-hover:-translate-y-2 transition-all duration-500">
             <div className="w-20 h-20 bg-emerald-800 rounded-2xl mx-auto flex items-center justify-center text-white shadow-lg">
                <MapIcon size={40} />
             </div>
             <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-black text-emerald-950 tracking-tighter leading-tight">Peta Indonesia: Menjelajahi Kebun di Setiap Provinsi</h2>
                <p className="text-base md:text-xl text-emerald-900/60 font-bold max-w-xl mx-auto">Informasi lengkap tentang berbagai kebun raya dan sejarah perkebunan yang ada di 38 provinsi Indonesia.</p>
             </div>
             <div className="inline-flex items-center gap-3 px-10 py-5 bg-emerald-900 text-white rounded-2xl font-black text-lg shadow-xl hover:bg-emerald-800 transition-all active:scale-95">
                Buka Atlas Nusantara <ArrowRight size={24} />
             </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 pt-32 pb-20 relative z-10 animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header Atlas */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 border-b border-emerald-100 pb-10">
          <div className="space-y-3 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-600 font-black uppercase tracking-[0.2em] text-[10px]">
              <Globe2 size={16} /> <span>Ensiklopedia Perkebunan & Kebun Raya</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-emerald-950 tracking-tighter">
              {selectedProvince ? `Provinsi ${selectedProvince}` : "Pilih Provinsi di Peta"}
            </h2>
            <p className="text-emerald-900/60 font-bold text-sm md:text-lg max-w-2xl leading-relaxed">
              {selectedProvince 
                ? `Melihat warisan perkebunan ikonik dan sejarah keajaiban flora di wilayah ${selectedProvince}.` 
                : "Gunakan navigasi nomor di bawah (1-38) untuk menjelajahi kekayaan kebun di seluruh penjuru Indonesia."}
            </p>
          </div>
          {selectedProvince && (
            <button 
              onClick={() => setSelectedProvince(null)}
              className="flex items-center gap-2 px-8 py-3 bg-emerald-900 text-white rounded-xl font-black shadow-lg hover:bg-emerald-800 transition-all active:scale-95 text-sm"
            >
              <ChevronLeft size={20} /> Kembali ke Peta
            </button>
          )}
        </div>

        {/* View 1: Grid Nomor (1-38) */}
        {!selectedProvince && (
          <div className="space-y-12">
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3 md:gap-4">
              {allProvinces.map((prov, index) => {
                const count = indonesianGardens.filter(g => g.province === prov).length;
                const isActive = count > 0;
                
                return (
                  <div 
                    key={prov}
                    onClick={() => setSelectedProvince(prov)}
                    title={prov}
                    className={`group relative glass p-4 md:p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 flex flex-col items-center justify-center gap-2
                      ${isActive ? 'bg-white border-emerald-500 shadow-md scale-105' : 'bg-white/40 border-emerald-50 opacity-50 hover:opacity-100 hover:scale-105'}`}
                  >
                    <span className={`text-xl font-black ${isActive ? 'text-emerald-800' : 'text-emerald-200'}`}>
                      {index + 1}
                    </span>
                    <span className="text-[9px] font-black uppercase tracking-tighter text-emerald-900/60 text-center truncate w-full">
                      {prov.split(' ')[0]}
                    </span>
                    {isActive && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                );
              })}
            </div>
            
            <div className="bg-emerald-900 text-white p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-10 shadow-2xl relative overflow-hidden">
               <div className="shrink-0 w-24 h-24 bg-white/10 rounded-[2rem] flex items-center justify-center">
                  <Flag size={48} className="text-emerald-200" />
               </div>
               <div className="space-y-2">
                  <h3 className="text-2xl font-black tracking-tight">Eksplorasi Perkebunan & Sejarah Botani</h3>
                  <p className="text-emerald-100/70 font-medium leading-relaxed max-w-3xl">Peta di atas merangkum daftar kebun yang ada di provinsi Indonesia. Penomoran mengikuti urutan geografis dari Barat ke Timur untuk memudahkan navigasi pengetahuan Anda.</p>
               </div>
               <div className="absolute right-[-2%] bottom-[-10%] opacity-5 rotate-12">
                  <MapIcon size={200} />
               </div>
            </div>
          </div>
        )}

        {/* View 2: Horizontal plantation list with optimized font */}
        {selectedProvince && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            {filteredGardens.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredGardens.map((garden) => (
                  <div 
                    key={garden.id}
                    onClick={() => setSelectedGarden(garden)}
                    className="group glass rounded-[2rem] p-8 cursor-pointer hover:bg-white transition-all border-2 border-emerald-50 hover:border-emerald-200 shadow-xl flex items-start gap-8"
                  >
                    <div className={`${garden.color} shrink-0 w-16 h-16 rounded-[1.2rem] flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                      {React.cloneElement(garden.icon as React.ReactElement<any>, { size: 28 })}
                    </div>
                    <div className="flex-grow space-y-2 min-w-0">
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-[9px] font-black uppercase tracking-widest border border-emerald-100">{garden.type}</span>
                        <span className="text-[10px] font-bold text-emerald-400">Didirikan: {garden.established}</span>
                      </div>
                      <h3 className="text-2xl font-black text-emerald-950 truncate leading-tight group-hover:text-emerald-700 transition-colors">{garden.name}</h3>
                      <p className="text-xs md:text-sm text-emerald-900/60 font-bold flex items-center gap-1">
                        <MapPin size={12} /> {garden.location}
                      </p>
                      <div className="pt-2">
                        <p className="text-emerald-900/80 font-medium text-sm leading-relaxed line-clamp-2 italic">
                          "{garden.description}"
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-24 text-center glass rounded-[3rem] border-2 border-dashed border-emerald-100">
                 <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-200 mb-6">
                    <BookOpen size={36} />
                 </div>
                 <h3 className="text-2xl font-black text-emerald-950 mb-2">Data Segera Diperbarui</h3>
                 <p className="text-emerald-900/40 font-bold max-w-sm mx-auto">Tim kami sedang memverifikasi daftar kebun raya dan sejarah perkebunan untuk wilayah ini.</p>
              </div>
            )}
          </div>
        )}

        {/* View 3: Detail Modal - Complete but readable */}
        {selectedGarden && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-10 bg-emerald-950/40 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-white rounded-[3rem] w-full max-w-3xl p-8 md:p-16 shadow-2xl relative animate-in zoom-in duration-300 overflow-y-auto max-h-[90vh] border-8 border-emerald-50">
              <button 
                onClick={() => setSelectedGarden(null)} 
                className="absolute top-8 right-8 w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-950 font-black hover:bg-emerald-100 transition-colors shadow-sm"
              >
                ✕
              </button>
              
              <div className="space-y-10">
                <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                   <div className={`${selectedGarden.color} p-6 rounded-[1.8rem] text-white shadow-2xl shrink-0`}>
                      {React.cloneElement(selectedGarden.icon as React.ReactElement<any>, { size: 40 })}
                   </div>
                   <div>
                      <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full font-black text-[10px] uppercase tracking-widest mb-3 border border-emerald-100">{selectedGarden.type}</div>
                      <h4 className="text-3xl md:text-5xl font-black text-emerald-950 tracking-tighter leading-none mb-2">{selectedGarden.name}</h4>
                      <p className="text-lg md:text-2xl text-emerald-600 font-bold">{selectedGarden.location}</p>
                   </div>
                </div>

                <div className="space-y-8">
                   <div className="bg-emerald-50/50 p-8 rounded-[2.5rem] border border-emerald-100 space-y-4">
                      <div className="flex items-center gap-2 mb-2 text-emerald-800/40 font-black uppercase tracking-widest text-[10px]">
                        <ScrollText size={16} /> <span>Sejarah & Narasi Botani</span>
                      </div>
                      <p className="text-lg md:text-xl text-emerald-950 font-bold leading-relaxed italic border-l-4 border-emerald-300 pl-6">
                        "{selectedGarden.history}"
                      </p>
                   </div>

                   <div className="space-y-4 px-2">
                      <div className="flex items-center gap-2 text-emerald-800/40 font-black uppercase tracking-widest text-[10px]">
                         <Info size={16} /> <span>Tentang Kawasan Ini</span>
                      </div>
                      <p className="text-base md:text-lg text-emerald-900 font-medium leading-relaxed">
                        {selectedGarden.description}
                      </p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                   <div className="glass p-6 rounded-2xl border-2 border-white shadow-sm">
                      <p className="text-[10px] font-black text-emerald-400 uppercase mb-2 tracking-wider">Koleksi Utama</p>
                      <p className="text-emerald-900 font-black text-base md:text-xl">{selectedGarden.specialty}</p>
                   </div>
                   <div className="glass p-6 rounded-2xl border-2 border-white shadow-sm">
                      <p className="text-[10px] font-black text-emerald-400 uppercase mb-2 tracking-wider">Tahun Pendirian</p>
                      <p className="text-emerald-900 font-black text-base md:text-xl">Est. {selectedGarden.established}</p>
                   </div>
                </div>

                <button 
                  onClick={() => setSelectedGarden(null)} 
                  className="w-full py-6 bg-emerald-900 text-white rounded-2xl font-black text-lg hover:bg-emerald-800 transition-all shadow-xl active:scale-95"
                >
                  Selesai Membaca
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default GardenMap;
