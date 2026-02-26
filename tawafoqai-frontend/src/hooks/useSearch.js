import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { searchService } from '../services/api';
import toast from 'react-hot-toast';

export const useSearch = (query, filters = {}, options = {}) => {
  return useQuery({
    queryKey: ['search', query, filters],
    queryFn: () => searchService.search(query, filters).then(res => res.data),
    enabled: !!query && query.length >= 2,
    staleTime: 2 * 60 * 1000,
    ...options,
  });
};

export const useSemanticSearch = (query, options = {}) => {
  return useQuery({
    queryKey: ['semanticSearch', query, options],
    queryFn: () => searchService.semanticSearch(query, options).then(res => res.data),
    enabled: !!query && query.length >= 3,
    staleTime: 2 * 60 * 1000,
  });
};

export const useSearchSuggestions = (query) => {
  return useQuery({
    queryKey: ['searchSuggestions', query],
    queryFn: () => searchService.getSuggestions(query).then(res => res.data),
    enabled: !!query && query.length >= 2,
    staleTime: 60 * 1000,
  });
};

export const useSearchHistory = () => {
  return useQuery({
    queryKey: ['searchHistory'],
    queryFn: () => searchService.getHistory().then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
};