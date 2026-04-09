import { z } from 'zod';
import { paginationSchema, uuidSchema } from './common.validator.js';

export const getUserByIdValidator = z.object({
    body: z.object({}).optional().default({}),
    params: z.object({
        userId: uuidSchema,
    }),
    query: z.object({}),
    headers: z.object({}).passthrough(),
});

export const listUsersValidator = z.object({
    body: z.object({}).optional().default({}),
    params: z.object({}),
    query: paginationSchema,
    headers: z.object({}).passthrough(),
});