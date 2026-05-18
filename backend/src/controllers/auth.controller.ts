import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { asyncHandler } from '../utils/asyncHandler';
import { apiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/ApiError';

export class AuthController {
  /**
   * Registers a new user (SALES role).
   */
  static register = asyncHandler(async (req: Request, res: Response) => {
    const { name, email, password } = req.body;
    const result = await AuthService.register({ name, email, password, role: 'SALES' });
    
    const formatted = apiResponse(201, result, 'Registration successful');
    return res.status(formatted.statusCode).json(formatted.response);
  });

  /**
   * Logins an existing user.
   */
  static login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const result = await AuthService.login(email, password);

    const formatted = apiResponse(200, result, 'Login successful');
    return res.status(formatted.statusCode).json(formatted.response);
  });

  /**
   * Returns current authenticated user profile.
   */
  static getMe = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized: Profile not found');
    }
    
    const formatted = apiResponse(200, { user: req.user }, 'User profile retrieved successfully');
    return res.status(formatted.statusCode).json(formatted.response);
  });
}
