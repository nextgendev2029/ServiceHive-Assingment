import dotenv from 'dotenv';
import { z } from 'zod';
import path from 'path';

// Load environmental files
dotenv.config({ path: path.join(__dirname, '../../.env') });

const envSchema = z.object({
  PORT: z.coerce.number().default(5050),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  MONGO_URI: z.string().url().default('mongodb://127.0.0.1:27017/gigflow'),
  JWT_SECRET: z.string().min(8).default('replace_with_secure_secret'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  ADMIN_EMAIL: z.string().email().default('admin@gigflow.com'),
  ADMIN_PASSWORD: z.string().min(6).default('Admin@123456'),
  ADMIN_NAME: z.string().default('Admin User'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:', JSON.stringify(parsed.error.format(), null, 2));
  process.exit(1);
}

export const env = parsed.data;
