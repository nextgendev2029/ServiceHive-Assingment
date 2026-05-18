import axiosClient from './axios';
import { ApiResponse } from '../types/api';
import { AuthResponse, User } from '../types/auth';

export class AuthApi {
  static async register(data: any): Promise<ApiResponse<AuthResponse>> {
    const res = await axiosClient.post<ApiResponse<AuthResponse>>('/auth/register', data);
    return res.data;
  }

  static async login(data: any): Promise<ApiResponse<AuthResponse>> {
    const res = await axiosClient.post<ApiResponse<AuthResponse>>('/auth/login', data);
    return res.data;
  }

  static async getMe(): Promise<ApiResponse<{ user: User }>> {
    const res = await axiosClient.get<ApiResponse<{ user: User }>>('/auth/me');
    return res.data;
  }
}
