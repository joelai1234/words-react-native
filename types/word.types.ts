export interface WordRoot {
  id: number;
  part: string | null;
  note: string;
}

export interface Explanation {
  translations: string[];
  word_types: string[];
  sentences: string[];
  notes?: string[];
}

export interface WordCard {
  id: number;
  word: string;
  created_at: string;
  explanations: Explanation[];
  phonetic: string;
  audio_url: string;
  word_roots: WordRoot[];
  position: number;
}

export interface WordCardsResponse {
  cards: WordCard[];
}