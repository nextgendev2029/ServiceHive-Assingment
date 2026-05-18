import { z } from 'zod';

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Mongoose ObjectId format');

export const getUserDetailsSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});
