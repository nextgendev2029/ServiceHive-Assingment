import axiosClient from './axios';
import { ApiResponse } from '../types/api';
import { Lead, LeadInput, PaginatedLeadsResponse } from '../types/lead';

export class LeadsApi {
  static async getLeads(filters: any): Promise<ApiResponse<PaginatedLeadsResponse>> {
    const res = await axiosClient.get<ApiResponse<PaginatedLeadsResponse>>('/leads', {
      params: filters,
    });
    return res.data;
  }

  static async getLeadById(id: string): Promise<ApiResponse<Lead>> {
    const res = await axiosClient.get<ApiResponse<Lead>>(`/leads/${id}`);
    return res.data;
  }

  static async createLead(data: LeadInput): Promise<ApiResponse<Lead>> {
    const res = await axiosClient.post<ApiResponse<Lead>>('/leads', data);
    return res.data;
  }

  static async updateLead(id: string, data: Partial<LeadInput>): Promise<ApiResponse<Lead>> {
    const res = await axiosClient.patch<ApiResponse<Lead>>(`/leads/${id}`, data);
    return res.data;
  }

  static async deleteLead(id: string): Promise<ApiResponse<{ id: string }>> {
    const res = await axiosClient.delete<ApiResponse<{ id: string }>>(`/leads/${id}`);
    return res.data;
  }

  static async exportLeadsCSV(filters: any): Promise<string> {
    const res = await axiosClient.get<string>('/leads/export/csv', {
      params: filters,
      responseType: 'text',
    });
    return res.data;
  }
}
