import { User } from '../models/User.model';
import { ApiError } from '../utils/ApiError';
import { generateToken } from '../utils/generateToken';
import { ROLES } from '../constants/roles';
import { IUser } from '../types/common';

export class AuthService {
  /**
   * Registers a new SALES user (ADMIN cannot be created publicly).
   */
  static async register(userData: IUser) {
    const existingUser = await User.findOne({ email: userData.email.toLowerCase() });
    if (existingUser) {
      throw new ApiError(409, 'Email is already registered');
    }

    // Force role to SALES for public registration
    const user = await User.create({
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: ROLES.SALES,
    });

    const token = generateToken(user._id, user.role);

    return {
      user,
      token,
    };
  }

  /**
   * Authenticates a user and returns their profile with a JWT.
   */
  static async login(email: string, password: string) {
    // Find user with password explicitly loaded (since transform excludes it by default in normal output)
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const token = generateToken(user._id, user.role);

    // Convert document to plain object to activate schema options/transforms
    const userObject = user.toJSON();

    return {
      user: userObject,
      token,
    };
  }
}
