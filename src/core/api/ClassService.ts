import { apiClient } from './apiClient';

export interface ClassItem {
  id: number;
  name: string;
  wali_kelas: string;
  student_count: number;
}

export interface ClassDetail {
  id: number;
  name: string;
  wali_kelas: string;
  students: Array<{
    id: number;
    name: string;
    nis: string;
    gender: string;
    status: string;
  }>;
}

export const ClassService = {
  getClasses: async (): Promise<ClassItem[]> => {
    const response = await apiClient.get('/classes');
    return response.data;
  },

  getClassDetail: async (id: string | number): Promise<ClassDetail> => {
    const response = await apiClient.get(`/classes/${id}`);
    return response.data;
  },

  createClass: async (data: { name: string; wali_kelas_id?: number }): Promise<any> => {
    return apiClient.post('/classes', data);
  },

  updateClass: async (id: number | string, data: { name: string; wali_kelas_id?: number }): Promise<any> => {
    return apiClient.put(`/classes/${id}`, data);
  },

  deleteClass: async (id: number | string): Promise<any> => {
    return apiClient.delete(`/classes/${id}`);
  }
};
