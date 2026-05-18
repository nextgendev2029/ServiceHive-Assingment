export const ROLES = {
  ADMIN: 'ADMIN',
  SALES: 'SALES',
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];
