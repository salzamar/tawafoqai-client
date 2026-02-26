import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { regulationsService } from '../services/api';
import toast from 'react-hot-toast';

export const useRegulations = (params = {}) => {
  return useQuery({
    queryKey: ['regulations', params],
    queryFn: () => regulationsService.getAll(params).then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
};

export const useRegulation = (id) => {
  return useQuery({
    queryKey: ['regulation', id],
    queryFn: () => regulationsService.getById(id).then(res => res.data),
    enabled: !!id,
  });
};

export const useCreateRegulation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => regulationsService.create(data).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['regulations'] });
      toast.success('تم إنشاء اللائحة بنجاح');
    },
    onError: (error) => {
      toast.error(error.response?.data?.detail || 'فشل في إنشاء اللائحة');
    },
  });
};

export const useUpdateRegulation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }) => regulationsService.update(id, data).then(res => res.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['regulations'] });
      queryClient.invalidateQueries({ queryKey: ['regulation', variables.id] });
      toast.success('تم تحديث اللائحة بنجاح');
    },
    onError: (error) => {
      toast.error(error.response?.data?.detail || 'فشل في تحديث اللائحة');
    },
  });
};

export const useDeleteRegulation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id) => regulationsService.delete(id).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['regulations'] });
      toast.success('تم حذف اللائحة بنجاح');
    },
    onError: (error) => {
      toast.error(error.response?.data?.detail || 'فشل في حذف اللائحة');
    },
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => regulationsService.getCategories().then(res => res.data),
    staleTime: 10 * 60 * 1000,
  });
};