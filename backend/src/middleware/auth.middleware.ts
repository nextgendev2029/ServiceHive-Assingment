import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { ApiError } from '../utils/ApiError';
import { User } from '../models/User.model';
import { asyncHandler } from '../utils/asyncHandler';

interface DecodedToken {
  id: string;
  role: string;
  iat: number;
  exp: number;
}

export const authenticate = asyncHandler(async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
  let token: string | undefined;

  // Read Bearer token from authorization header
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    throw new ApiError(401, 'Unauthorized: Access token is missing');
  }

  // Verify JWT token signature
  const decoded = jwt.verify(token, env.JWT_SECRET) as DecodedToken;

  // Retrieve user and attach to the request
  const user = await User.findById(decoded.id).select('-password');
  if (!user) {
    throw new ApiError(401, 'Unauthorized: User associated with this token does not exist');
  }

  req.user = user;
  next();
});
