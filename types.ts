
export interface PlantInfo {
  name: string;
  scientificName: string;
  family: string;
  history: string;
  description: string;
  botanicalFacts: string[];
  careInstructions: {
    light: string;
    water: string;
    soil: string;
  };
  symbolism: string;
  plantingSteps: string[];
  propagation: string;
  pestAndDiseases: string;
  bestSeason: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  optionExplanations: string[]; // Penjelasan untuk masing-masing opsi sesuai urutan index
}

export type AppView = 'home' | 'encyclopedia' | 'quiz' | 'map' | 'assistant' | 'game';
