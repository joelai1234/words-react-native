import { mockData } from '../data/mockData';
import { WordCardsResponse } from '../types/word.types';

export const api = {
  getWordCards: async (): Promise<WordCardsResponse> => {
    // 模擬 API 延遲
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // 暫時使用 mockData，之後可以替換成真實 API 呼叫
    // return fetch('/api/word-cards').then(res => res.json());
    
    return mockData as WordCardsResponse;
  },
};