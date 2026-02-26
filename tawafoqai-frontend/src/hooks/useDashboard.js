import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { dashboardService, complianceService, reportsService } from '../services/api';
import toast from 'react-hot-toast';

// Dashboard Hooks
export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboardStats'],
    queryFn: () => dashboardService.getStats().then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
};

export const useRecentActivity = () => {
  return useQuery({
    queryKey: ['recentActivity'],
    queryFn: () => dashboardService.getRecentActivity().then(res => res.data),
    staleTime: 2 * 60 * 1000,
  });
};

export const useComplianceOverview = () => {
  return useQuery({
    queryKey: ['complianceOverview'],
    queryFn: () => dashboardService.getComplianceOverview().then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
};

export const useUpcomingDeadlines = () => {
  return useQuery({
    queryKey: ['upcomingDeadlines'],
    queryFn: () => dashboardService.getUpcomingDeadlines().then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
};

// Compliance Hooks
export const useProjects = () => {
  return useQuery({
    queryKey: ['projects'],
    queryFn: () => complianceService.getProjects().then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
};

export const useProject = (id) => {
  return useQuery({
    queryKey: ['project', id],
    queryFn: () => complianceService.getProjectById(id).then(res => res.data),
    enabled: !!id,
  });
};

export const useCreateProject = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => complianceService.createProject(data).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('تم إنشاء المشروع بنجاح');
    },
    onError: (error) => {
      toast.error(error.response?.data?.detail || 'فشل في إنشاء المشروع');
    },
  });
};

export const useDeleteProject = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id) => complianceService.deleteProject(id).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('تم حذف المشروع بنجاح');
    },
    onError: (error) => {
      toast.error(error.response?.data?.detail || 'فشل في حذف المشروع');
    },
  });
};

// Reports Hooks
export const useReports = () => {
  return useQuery({
    queryKey: ['reports'],
    queryFn: () => reportsService.getAll().then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
};

export const useGenerateReport = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (projectId) => reportsService.generateComplianceReport(projectId).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      toast.success('تم إنشاء التقرير بنجاح');
    },
    onError: (error) => {
      toast.error(error.response?.data?.detail || 'فشل في إنشاء التقرير');
    },
  });
};