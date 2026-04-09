import { z } from 'zod';
import { emailSchema, nameSchema, passwordSchema } from './common.validator.js';

export const registerValidator = z.object({
    body: z.object({
        full_name: nameSchema,
        email: emailSchema,
        password: passwordSchema,
        institution_name: z.string().trim().min(2).max(150),
        institution_short_name: z.string().trim().min(2).max(50),
        institution_type: z.enum([
            'high_school',
            'college',
            'university',
            'preschool',
            'vocational_school',
        ]),
        subdomain: z
            .string()
            .trim()
            .min(3)
            .max(50)
            .regex(/^[a-z0-9-]+$/, 'Subdomain may only contain lowercase letters, numbers, and hyphens'),
        phone_number: z.string().trim().min(7).max(20),
        country: z.string().trim().min(2).max(100),
        state_region: z.string().trim().min(2).max(100),
        city: z.string().trim().min(2).max(100),
        full_address: z.string().trim().min(5).max(255),
        official_email: emailSchema,
    }),
    params: z.object({}),
    query: z.object({}),
    headers: z.object({}).passthrough(),
});

export const loginValidator = z.object({
    body: z.object({
        email: emailSchema,
        password: z.string().min(1, 'Password is required'),
    }),
    params: z.object({}),
    query: z.object({}),
    headers: z.object({}).passthrough(),
});

export const refreshTokenValidator = z.object({
    body: z.object({}).optional().default({}),
    params: z.object({}),
    query: z.object({}),
    headers: z.object({}).passthrough(),
});

export const forgotPasswordValidator = z.object({
    body: z.object({
        email: emailSchema,
    }),
    params: z.object({}),
    query: z.object({}),
    headers: z.object({}).passthrough(),
});

export const resetPasswordValidator = z.object({
    body: z.object({
        token: z.string().min(1),
        password: passwordSchema,
    }),
    params: z.object({}),
    query: z.object({}),
    headers: z.object({}).passthrough(),
});

export const verifyEmailValidator = z.object({
    body: z.object({
        token: z.string().min(1),
    }),
    params: z.object({}),
    query: z.object({}),
    headers: z.object({}).passthrough(),
});