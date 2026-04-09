import { z } from 'zod';

export const uuidSchema = z.string().uuid();

export const paginationSchema = z.object({
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().optional(),
});

export const emailSchema = z.string().trim().email();

export const passwordSchema = z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .max(128, 'Password is too long');

export const nameSchema = z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters long')
    .max(100, 'Name is too long');