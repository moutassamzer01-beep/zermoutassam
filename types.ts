
export type Category = 'ColdWar' | 'AlgerianRevolution';
export type SubCategory = 'Terms' | 'Personalities' | 'Dates';

export interface ContentItem {
  id: string;
  title: string;
  description: string;
  details?: string; // حقل جديد للمعلومات المطولة
  date?: string;
  imageUrl?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface Highlight {
  id: string;
  title: string;
  period: string;
  summary: string;
}

export interface SectionData {
  Terms: ContentItem[];
  Personalities: ContentItem[];
  Dates: ContentItem[];
  Quiz: QuizQuestion[];
  Flashcards: Flashcard[];
  Highlights: Highlight[];
}
