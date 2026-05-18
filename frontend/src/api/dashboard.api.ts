import axiosClient from './axios';
import { ApiResponse } from '../types/api';
import { Lead } from '../types/lead';

export interface DashboardStats {
  totalLeads: number;
  statusBreakdown: {
    new: number;
    contacted: number;
    qualified: number;
    lost: number;
  };
  sourceBreakdown: {
    Website: number;
    Instagram: number;
    Referral: number;
  };
  recentLeads: Lead[];
}

export class DashboardApi {
  static async getStats(): Promise<ApiResponse<DashboardStats>> {
    const res = await axiosClient.get<ApiResponse<DashboardStats>>('/dashboard/stats');
    return res.data;
  }
}
