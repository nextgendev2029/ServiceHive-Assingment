import { User } from './auth';

export type UserDirectory = User;

export interface UsersListResponse {
  users: UserDirectory[];
}
