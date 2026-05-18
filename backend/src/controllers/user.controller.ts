import { Request, Response } from 'express';
import { User } from '../models/User.model';
import { asyncHandler } from '../utils/asyncHandler';
import { apiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/ApiError';

export class UserController {
  /**
   * Fetches the full user list.
   * Admin-only access.
   */
  static getUsers = asyncHandler(async (req: Request, res: Response) => {
    // Find all users sorted by name
    const users = await User.find({}).sort({ name: 1 });
    
    const formatted = apiResponse(200, users, 'Users retrieved successfully');
    return res.status(formatted.statusCode).json(formatted.response);
  });
}
