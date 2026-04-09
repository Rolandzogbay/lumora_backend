import { z } from 'zod';

export const tenantResolutionValidator = z.object({
    body: z.object({}).optional().default({}),
    params: z.object({}),
    query: z.object({}),
    headers: z.object({}).passthrough(),
});

export const createTenantUserInviteValidator = z.object({
    body: z.object({
        email: z.string().trim().z.email(),
        full_name: z.string().trim().min(2).max(100),
        role_codes: z.array(z.string().trim().min(2)).min(1),
    }),
    params: z.object({}),
    query: z.object({}),
    headers: z.object({}).passthrough(),
});