
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, Sparkles, Trash2 } from 'lucide-react';
import { askPlantAssistant } from '../services/gemini';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

const PlantAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "Halo! Saya Astro, asisten botanis Anda. Ingin tahu cara merawat mawar, atau penasaran kenapa daun Monstera bolong-bolong? Tanya saya apa saja!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const response = await askPlantAssistant(userMsg);
      setMessages(prev => [...prev, { role: 'assistant', text: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Akar sistem saya sedang bermasalah. Coba lagi nanti ya!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 pt-32 md:pt-48 pb-10 max-w-4xl h-[90vh] flex flex-col">
      <div className="text-center mb-8">
        <h2 className="text-4xl md:text-6xl font-black text-emerald-950 tracking-tight">Tanya Astro</h2>
        <p className="text-emerald-800 font-bold mt-2">Pakar botani AI pribadi di saku Anda.</p>
      </div>

      <div className="flex-grow glass rounded-[2.5rem] border-2 border-white shadow-2xl flex flex-col overflow-hidden bg-white/40">
        {/* Chat Area */}
        <div className="flex-grow overflow-y-auto p-6 md:p-10 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-2`}>
              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${msg.role === 'user' ? 'bg-emerald-700 text-white' : 'bg-white text-emerald-700'}`}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className={`max-w-[85%] md:max-w-[70%] p-5 md:p-6 rounded-[1.8rem] text-lg font-bold leading-relaxed shadow-sm ${
                msg.role === 'user' 
                ? 'bg-emerald-700 text-white rounded-tr-none' 
                : 'bg-white text-emerald-950 rounded-tl-none border border-emerald-50'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-emerald-700 shadow-lg">
                <Loader2 className="animate-spin" size={20} />
              </div>
              <div className="bg-white/60 p-6 rounded-[1.8rem] rounded-tl-none border border-emerald-50 italic text-emerald-800">
                Sedang memetik jawaban...
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 md:p-8 bg-white/80 border-t-2 border-emerald-50">
          <form onSubmit={handleSend} className="relative flex items-center gap-4">
             <button 
                type="button" 
                onClick={() => setMessages([{ role: 'assistant', text: "Halo lagi! Ada yang bisa Astro bantu?" }])}
                className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-100 transition-colors"
                title="Hapus Percakapan"
             >
                <Trash2 size={20} />
             </button>
             <div className="relative flex-grow">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ketik pertanyaanmu di sini..."
                  className="w-full px-8 py-5 rounded-2xl bg-white border-2 border-emerald-100 outline-none text-emerald-950 font-bold focus:border-emerald-500 shadow-sm pr-16"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="absolute right-2 top-2 bottom-2 px-6 bg-emerald-700 text-white rounded-xl hover:bg-emerald-600 transition-all active:scale-95 disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
             </div>
          </form>
          <div className="mt-4 flex justify-center gap-6">
             <p className="text-[10px] font-black uppercase tracking-widest text-emerald-800/40 flex items-center gap-2">
                <Sparkles size={10} /> Didukung oleh Gemini AI
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantAssistant;
