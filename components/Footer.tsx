
import React from 'react';
import { Github, Twitter, Instagram, Trees } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="glass border-t-2 border-white pt-16 pb-12 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-700 p-2 rounded-xl text-white">
                <Trees size={24} />
              </div>
              <h3 className="text-2xl font-black text-emerald-950 tracking-tighter">
                Botani<span className="text-emerald-600">Verse</span>
              </h3>
            </div>
            <p className="text-emerald-900 font-bold leading-relaxed max-w-sm">
              Menghubungkan Anda dengan ribuan keajaiban flora melalui kecanggihan AI. Mari lestarikan dunia untuk masa depan yang lebih rimbun dan segar.
            </p>
          </div>

          <div>
            <h4 className="font-black text-emerald-950 mb-6 uppercase text-xs tracking-[0.3em]">Menu</h4>
            <ul className="space-y-4 text-emerald-900 font-bold">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Beranda</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Ensiklopedia</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Kuis IQ Flora</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-emerald-950 mb-6 uppercase text-xs tracking-[0.3em]">Sosial Media</h4>
            <div className="flex gap-4">
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-emerald-900 hover:bg-emerald-700 hover:text-white transition-all shadow-md border border-emerald-50">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-emerald-800/60 text-sm font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} BotaniVerse Garden.
          </p>
          <div className="flex gap-6 text-sm font-bold text-emerald-800/60 uppercase tracking-widest">
            <a href="#" className="hover:text-emerald-950">Privasi</a>
            <a href="#" className="hover:text-emerald-950">Syarat</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
