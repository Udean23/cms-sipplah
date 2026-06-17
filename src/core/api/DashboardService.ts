import { apiClient } from './apiClient';

export interface DashboardData {
  total_students: number;
  violations_this_month: number;
  students_without_class: number;
  total_violations: number;
  monthly_trends: {
    labels: string[];
    data: number[];
  };
  category_distribution: {
    labels: string[];
    data: number[];
  };
  class_violations: {
    labels: string[];
    data: number[];
  };
  top_offenders: Array<{
    id: number;
    name: string;
    kelas: string;
    issue: string;
    points: number;
  }>;
}

export const DashboardService = {
  getDashboardData: async (): Promise<DashboardData> => {
    const response = await apiClient.get('/dashboard');
    return response.data;
  }
};
