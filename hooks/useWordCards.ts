import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import { WordCardsResponse } from '../types/word.types';

export const useWordCards = () => {
  return useQuery<WordCardsResponse>({
    queryKey: ['wordCards'],
    queryFn: api.getWordCards,
    staleTime: 1000 * 60 * 5, // 5 分鐘
    gcTime: 1000 * 60 * 10, // 10 分鐘 (之前的 cacheTime)
  });
};