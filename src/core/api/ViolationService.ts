import { apiClient } from './apiClient';

export interface ViolationItem {
  no: number;
  id: number;
  name: string;
  nis: string;
  kelas: string;
  type: string;
  point: number;
  date: string;
  author: string;
}

export interface ViolationCategoryItem {
  no: number;
  id: number;
  name: string;
  point: number;
  desc: string;
}

export const ViolationService = {
  getViolations: async (params?: { search?: string; class?: string; points?: string }): Promise<ViolationItem[]> => {
    const query = new URLSearchParams(params as any).toString();
    const response = await apiClient.get(`/violations?${query}`);
    return response.data;
  },

  createViolation: async (data: { student_name: string; violation_types: string[]; description?: string }): Promise<any> => {
    return apiClient.post('/violations', data);
  },

  deleteViolation: async (id: number | string): Promise<any> => {
    return apiClient.delete(`/violations/${id}`);
  },

  getCategories: async (params?: { search?: string; point_filter?: string }): Promise<ViolationCategoryItem[]> => {
    const query = new URLSearchParams(params as any).toString();
    const response = await apiClient.get(`/violation-categories?${query}`);
    return response.data;
  },

  createCategory: async (data: { name: string; point: number; desc?: string }): Promise<any> => {
    return apiClient.post('/violation-categories', data);
  },

  updateCategory: async (id: number | string, data: { name: string; point: number; desc?: string }): Promise<any> => {
    return apiClient.put(`/violation-categories/${id}`, data);
  },

  deleteCategory: async (id: number | string): Promise<any> => {
    return apiClient.delete(`/violation-categories/${id}`);
  }
};
