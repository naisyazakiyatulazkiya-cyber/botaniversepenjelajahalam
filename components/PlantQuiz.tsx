
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { generateQuiz } from '../services/gemini';
import { QuizQuestion } from '../types';
import { BrainCircuit, Trophy, RotateCcw, CheckCircle2, XCircle, ChevronRight, Sparkles, Flower2, Heart, Info, Lightbulb, BookOpen } from 'lucide-react';

const FlowerConfetti = () => {
  const flowers = useMemo(() => Array.from({ length: 30 }), []);
  return (
    <div className="fixed inset-0 pointer-events-none z-[150] overflow-hidden">
      {flowers.map((_, i) => (
        <div 
          key={i}
          className="absolute animate-bounce"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-10%`,
            animation: `fall ${4 + Math.random() * 5}s linear infinite`,
            animationDelay: `${Math.random() * 4}s`,
            opacity: 0.8
          }}
        >
          <Flower2 className={i % 2 === 0 ? "text-pink-400" : "text-yellow-400"} size={20 + Math.random() * 20} />
        </div>
      ))}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(115vh) rotate(720deg); }
        }
      `}</style>
    </div>
  );
};

const PlantQuiz: React.FC = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const finalScore = Math.round((correctCount / (questions.length || 10)) * 100);

  const loadQuiz = useCallback(async () => {
    setLoading(true);
    setQuizFinished(false);
    setCurrentIndex(0);
    setCorrectCount(0);
    setShowResult(false);
    setSelectedOption(null);
    try {
      const data = await generateQuiz();
      setQuestions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQuiz();
  }, [loadQuiz]);

  const handleOptionSelect = (idx: number) => {
    if (showResult) return;
    setSelectedOption(idx);
    setShowResult(true);
    if (questions[currentIndex].options[idx] === questions[currentIndex].correctAnswer) {
      setCorrectCount(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] pt-32 px-6">
        <BrainCircuit className="text-emerald-600 animate-pulse mb-6" size={48} />
        <p className="text-emerald-800 font-bold tracking-widest uppercase text-xs text-center">
          Menyiapkan Kuis Tanaman...
        </p>
      </div>
    );
  }

  if (quizFinished) {
    const isPerfect = finalScore === 100;
    return (
      <div className="max-w-xl mx-auto pt-32 pb-20 px-6 text-center animate-in zoom-in duration-700 relative z-10">
        {isPerfect && <FlowerConfetti />}
        <div className="inline-block p-10 glass rounded-[2.5rem] border-2 border-white shadow-xl mb-8">
           <Trophy size={64} className={isPerfect ? 'text-yellow-500' : 'text-emerald-700'} />
           <h2 className="text-2xl font-black mt-6 text-emerald-950">
             {isPerfect ? 'MASTER BOTANI!' : 'Kuis Selesai'}
           </h2>
           <div className="mt-4 flex items-baseline justify-center gap-2">
             <span className="text-5xl font-black text-emerald-700">{finalScore}</span>
             <span className="text-lg font-bold text-emerald-300">/ 100</span>
           </div>
        </div>
        <button onClick={loadQuiz} className="w-full sm:w-auto px-8 py-4 rounded-xl font-black flex items-center justify-center gap-3 mx-auto bg-emerald-900 text-white hover:bg-emerald-800 shadow-lg active:scale-95 text-sm">
          <RotateCcw size={18} /> Coba Lagi
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="container mx-auto px-5 pt-32 pb-20 relative z-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-emerald-600 font-black uppercase tracking-[0.2em] text-[10px]">
                <Sparkles size={12} /> <span>Edukasi Botani Astro</span>
            </div>
            <h2 className="text-xl font-black text-emerald-950">Pertanyaan {currentIndex + 1}</h2>
          </div>
          <div className="text-sm font-black text-emerald-900/40">{currentIndex + 1} / 10</div>
        </div>

        {currentQ && (
          <div key={currentIndex} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="bg-white/95 rounded-[2rem] p-6 md:p-10 shadow-xl border-2 border-white mb-6">
               <h3 className="text-lg md:text-2xl font-black text-emerald-950 leading-snug mb-8">
                {currentQ.question}
              </h3>

              {/* Grid Opsi Jawaban */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {currentQ.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = option === currentQ.correctAnswer;
                  
                  let cardStyle = "bg-emerald-50/50 border-2 border-transparent text-emerald-950";
                  if (showResult) {
                    if (isCorrect) cardStyle = "bg-emerald-600 text-white border-emerald-600 shadow-md scale-[1.02]";
                    else if (isSelected) cardStyle = "bg-rose-500 text-white border-rose-500 shadow-md";
                    else cardStyle = "opacity-30 bg-emerald-50/10";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(idx)}
                      disabled={showResult}
                      className={`w-full p-4 md:p-6 rounded-xl text-left text-sm md:text-base font-bold transition-all flex items-center justify-between ${cardStyle} ${!showResult && 'hover:bg-emerald-100/50 hover:border-emerald-200'}`}
                    >
                      <span className="flex-1">{option}</span>
                      {showResult && isCorrect && <CheckCircle2 size={18} className="shrink-0 ml-2" />}
                      {showResult && isSelected && !isCorrect && <XCircle size={18} className="shrink-0 ml-2" />}
                    </button>
                  );
                })}
              </div>

              {/* Bagian Penjelasan Lengkap (Muncul setelah menjawab) */}
              {showResult && (
                <div className="space-y-6 mt-10 border-t-2 border-emerald-50 pt-10 animate-in fade-in slide-in-from-top-4 duration-700">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700">
                       <BookOpen size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-emerald-950 leading-tight">Penjelasan Mendalam</h4>
                      <p className="text-[10px] font-black uppercase text-emerald-500 tracking-widest">Wawasan Ilmiah & Botani</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {currentQ.options.map((option, idx) => {
                      const isCorrect = option === currentQ.correctAnswer;
                      const isSelected = selectedOption === idx;
                      
                      return (
                        <div 
                          key={idx} 
                          className={`p-5 rounded-2xl border-2 transition-all duration-500 flex gap-4 items-start ${
                            isCorrect 
                            ? 'bg-emerald-50 border-emerald-200 shadow-sm ring-1 ring-emerald-300/50' 
                            : isSelected 
                              ? 'bg-rose-50 border-rose-100' 
                              : 'bg-white border-gray-100 opacity-80'
                          }`}
                        >
                           <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 ${
                             isCorrect ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-500'
                           }`}>
                              {isCorrect ? <Lightbulb size={16} /> : <span className="text-xs font-black">{idx + 1}</span>}
                           </div>
                           <div className="space-y-1">
                             <div className="flex items-center gap-2">
                               <p className="text-sm font-black text-emerald-950">{option}</p>
                               {isCorrect && <span className="text-[8px] font-black uppercase bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded-md">Benar</span>}
                               {isSelected && !isCorrect && <span className="text-[8px] font-black uppercase bg-rose-200 text-rose-800 px-2 py-0.5 rounded-md">Pilihan Anda</span>}
                             </div>
                             <p className="text-xs md:text-sm text-emerald-900/70 font-medium leading-relaxed">
                               {currentQ.optionExplanations[idx]}
                             </p>
                           </div>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={handleNext}
                    className="mt-10 w-full py-5 bg-emerald-800 text-white rounded-xl font-black text-base flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all active:scale-95 shadow-xl"
                  >
                    {currentIndex < questions.length - 1 ? 'Lanjutkan ke Soal Berikutnya' : 'Selesaikan Kuis & Lihat Hasil'} <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </div>
            
            <div className="text-center px-4 mt-8">
               <p className="text-[10px] font-bold text-emerald-900/30 uppercase tracking-[0.2em] leading-relaxed max-w-md mx-auto">
                  Setiap penjelasan disusun secara ilmiah untuk memberikan pemahaman menyeluruh tentang ekosistem tanaman Indonesia.
               </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantQuiz;
