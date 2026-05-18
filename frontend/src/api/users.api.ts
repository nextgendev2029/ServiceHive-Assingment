import axiosClient from './axios';
import { ApiResponse } from '../types/api';
import { User } from '../types/auth';

export class UsersApi {
  static async getUsers(): Promise<ApiResponse<User[]>> {
    const res = await axiosClient.get<ApiResponse<User[]>>('/users');
    return res.data;
  }
}
