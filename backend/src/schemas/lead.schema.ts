import { z } from 'zod';
import { LEAD_STATUS_LIST, LEAD_SOURCE_LIST } from '../constants/lead';

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Mongoose ObjectId format');

export const createLeadSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Lead name is required',
    }).min(2, 'Name must be at least 2 characters'),
    email: z.string({
      required_error: 'Lead email is required',
    }).email('Please provide a valid email'),
    status: z.enum(LEAD_STATUS_LIST as [string, ...string[]]).default('New').optional(),
    source: z.enum(LEAD_SOURCE_LIST as [string, ...string[]], {
      required_error: 'Lead source is required',
    }),
    owner: objectIdSchema.optional(), // Admin can assign owner, Sales automatically self-assigned in controller
  }),
});

export const updateLeadSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').optional(),
    email: z.string().email('Please provide a valid email').optional(),
    status: z.enum(LEAD_STATUS_LIST as [string, ...string[]]).optional(),
    source: z.enum(LEAD_SOURCE_LIST as [string, ...string[]]).optional(),
    owner: objectIdSchema.optional(), // Admin can reassign owner, Sales can't or ignores it
  }),
  params: z.object({
    id: objectIdSchema,
  }),
});

export const deleteLeadSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});

export const getLeadSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});
