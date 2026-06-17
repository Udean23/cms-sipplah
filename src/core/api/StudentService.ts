import { apiClient } from './apiClient';

export interface StudentItem {
  id: string;
  nama: string;
  nis: string;
  kelas: string;
  gender: string;
  poin: number;
  active: boolean;
}

export interface StudentDetail {
  id: string;
  nama: string;
  status: string;
  nis: string;
  dob: string;
  gender: string;
  phone: string;
  address: string;
  kelas: string;
  waliKelas: string;
  totalPoin: number;
  statusPoin: string;
  history: Array<{
    no: number;
    id: number;
    type: string;
    point: string;
    date: string;
    author: string;
  }>;
}

export const StudentService = {
  getStudents: async (params?: { class?: string; search?: string; sort_by?: string; sort_order?: string }): Promise<StudentItem[]> => {
    const query = new URLSearchParams(params as any).toString();
    const response = await apiClient.get(`/students?${query}`);
    return response.data;
  },

  getStudentDetail: async (id: string | number): Promise<StudentDetail> => {
    const response = await apiClient.get(`/students/${id}`);
    return response.data;
  },

  createStudent: async (data: { nama: string; nis: string; gender: string; kelas?: string | null; dob?: string; phone?: string; address?: string }): Promise<any> => {
    return apiClient.post('/students', data);
  },

  updateStudent: async (id: string | number, data: any): Promise<any> => {
    return apiClient.put(`/students/${id}`, data);
  },

  deactivateStudent: async (id: string | number): Promise<any> => {
    return apiClient.delete(`/students/${id}`);
  },

  importCsv: async (file: File): Promise<any> => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.postMultipart('/students/import', formData);
  }
,
  exportCsv: async (): Promise<Blob> => {
    const response = await apiClient.getRaw('/students/export');
    return await response.blob();
  }
};
