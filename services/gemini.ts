
import { GoogleGenAI, Type } from "@google/genai";
import { PlantInfo, QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchPlantData = async (query: string): Promise<PlantInfo | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Berikan informasi mendalam tentang tanaman "${query}" yang ada di Indonesia dalam format JSON bahasa Indonesia. 
      Sertakan:
      1. Nama ilmiah, keluarga, sejarah asal-usul di Indonesia, deskripsi umum.
      2. Fakta botani unik.
      3. Instruksi perawatan (cahaya, air, tanah).
      4. Simbolisme/makna budaya dalam masyarakat Indonesia.
      5. Panduan langkah demi langkah cara menanam (plantingSteps).
      6. Cara propagasi/perbanyakan (propagation).
      7. Hama dan penyakit umum serta penanganannya (pestAndDiseases).
      8. Musim atau waktu terbaik untuk menanam di iklim tropis (bestSeason).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            scientificName: { type: Type.STRING },
            family: { type: Type.STRING },
            history: { type: Type.STRING },
            description: { type: Type.STRING },
            botanicalFacts: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            careInstructions: {
              type: Type.OBJECT,
              properties: {
                light: { type: Type.STRING },
                water: { type: Type.STRING },
                soil: { type: Type.STRING }
              }
            },
            symbolism: { type: Type.STRING },
            plantingSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            propagation: { type: Type.STRING },
            pestAndDiseases: { type: Type.STRING },
            bestSeason: { type: Type.STRING }
          },
          required: [
            "name", "scientificName", "family", "history", "description", 
            "botanicalFacts", "careInstructions", "symbolism", "plantingSteps",
            "propagation", "pestAndDiseases", "bestSeason"
          ]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error fetching plant data:", error);
    return null;
  }
};

export const generateQuiz = async (category: string = 'ilmu botani dan tanaman Indonesia'): Promise<QuizQuestion[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Buat 10 soal kuis pilihan ganda tentang ilmu botani dan tanaman Indonesia dalam format JSON bahasa Indonesia. 
      
      ATURAN UNTUK PENJELASAN (MUTLAK):
      - 'optionExplanations' WAJIB berisi 4 penjelasan ilmiah yang berbeda untuk SETIAP opsi (indeks 0-3).
      - Penjelasan harus ELABORATIF: Jelaskan fungsi biologis, struktur kimia, atau alasan ilmiah di baliknya.
      - JANGAN hanya mengulang pilihan jawaban.
      - Jelaskan MENGAPA opsi yang benar adalah benar secara sains, dan jelaskan definisi ilmiah dari opsi yang salah sehingga pengguna paham perbedaannya.
      - Contoh: Jika soal tentang klorofil, penjelasan klorofil harus menyebutkan perannya dalam fotosintesis untuk mengubah energi cahaya menjadi energi kimia.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.INTEGER },
              question: { type: Type.STRING },
              options: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.STRING },
              optionExplanations: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["id", "question", "options", "correctAnswer", "optionExplanations"]
          }
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error generating quiz:", error);
    return [];
  }
};

export const askPlantAssistant = async (message: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: "Anda adalah pakar botani ramah bernama 'Astro'. Jawab pertanyaan tentang tanaman, perkebunan di Indonesia, berkebun, dan ilmu alam dengan bahasa yang mudah dimengerti, edukatif, dan penuh semangat. Fokuslah pada konteks flora Indonesia jika memungkinkan.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Assistant error:", error);
    return "Maaf, sepertinya akar saya sedikit kusut. Bisa ulangi pertanyaannya?";
  }
};
