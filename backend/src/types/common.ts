import { Document, Model, Types } from 'mongoose';
import { UserRole } from '../constants/roles';
import { LeadStatus, LeadSource } from '../constants/lead';

export interface IUser {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUserDocument extends IUser, Document {
  password: string; // Ensure password is required in the document context for hashing/comparing
  comparePassword(password: string): Promise<boolean>;
}

export interface IUserModel extends Model<IUserDocument> {}

export interface ILead {
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  owner: Types.ObjectId | string | IUserDocument;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ILeadDocument extends ILead, Document {}

export interface ILeadModel extends Model<ILeadDocument> {}

export interface IPaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}
