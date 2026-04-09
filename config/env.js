import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

    APP_NAME: z.string().min(1).default('Lumora Auth API'),
    APP_VERSION: z.string().min(1).default('1.0.0'),

    PORT: z.coerce.number().int().positive().default(5000),
    HOST: z.string().min(1).default('0.0.0.0'),

    API_BASE_URL: z.string().url(),
    FRONTEND_BASE_URL: z.string().url(),

    APP_DOMAIN: z.string().min(1),
    ROOT_DOMAIN: z.string().min(1),

    DATABASE_URL: z.string().min(1),

    DB_POOL_MAX: z.coerce.number().int().positive().default(20),
    DB_POOL_MIN: z.coerce.number().int().nonnegative().default(2),
    DB_POOL_IDLE_TIMEOUT_MS: z.coerce.number().int().positive().default(10000),
    DB_POOL_CONNECTION_TIMEOUT_MS: z.coerce.number().int().positive().default(10000),

    JWT_ACCESS_SECRET: z.string().min(16),
    JWT_REFRESH_SECRET: z.string().min(16),
    JWT_ACCESS_EXPIRES_IN: z.string().min(1).default('15m'),
    JWT_REFRESH_EXPIRES_IN: z.string().min(1).default('7d'),
    JWT_ISSUER: z.string().min(1).default('lumora-auth'),
    JWT_AUDIENCE: z.string().min(1).default('lumora-platform'),

    BCRYPT_SALT_ROUNDS: z.coerce.number().int().min(10).max(15).default(12),
    PASSWORD_MIN_LENGTH: z.coerce.number().int().min(8).default(8),
    LOGIN_MAX_ATTEMPTS: z.coerce.number().int().positive().default(5),
    LOGIN_LOCK_TIME_MINUTES: z.coerce.number().int().positive().default(15),

    COOKIE_DOMAIN: z.string().min(1),
    COOKIE_SECURE: z.coerce.boolean().default(false),
    COOKIE_HTTP_ONLY: z.coerce.boolean().default(true),
    COOKIE_SAME_SITE: z.enum(['lax', 'strict', 'none']).default('lax'),
    REFRESH_COOKIE_NAME: z.string().min(1).default('lumora_refresh_token'),

    CORS_ALLOWED_ORIGINS: z.string().min(1),

    RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(900000),
    RATE_LIMIT_MAX: z.coerce.number().int().positive().default(100),
    LOGIN_RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(900000),
    LOGIN_RATE_LIMIT_MAX: z.coerce.number().int().positive().default(5),
    PASSWORD_RESET_RATE_LIMIT_MAX: z.coerce.number().int().positive().default(3),

    TENANT_SUBDOMAIN_ENABLED: z.coerce.boolean().default(true),
    TENANT_HEADER_NAME: z.string().min(1).default('x-tenant-id'),
    TENANT_FALLBACK_MODE: z.enum(['header', 'subdomain']).default('header'),

    MAIL_PROVIDER: z.string().min(1).default('smtp'),
    MAIL_FROM_NAME: z.string().min(1),
    MAIL_FROM_ADDRESS: z.string().email(),

    SMTP_HOST: z.string().min(1).optional(),
    SMTP_PORT: z.coerce.number().int().positive().optional(),
    SMTP_SECURE: z.coerce.boolean().default(false),
    SMTP_USER: z.string().optional(),
    SMTP_PASS: z.string().optional(),

    LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
    REQUEST_LOGGING_ENABLED: z.coerce.boolean().default(true),

    MAX_FILE_SIZE_MB: z.coerce.number().int().positive().default(5),
    UPLOAD_PROVIDER: z.string().min(1).default('local'),

    ENABLE_EMAIL_VERIFICATION: z.coerce.boolean().default(true),
    ENABLE_TWO_FACTOR_AUTH: z.coerce.boolean().default(false),
    ENABLE_AUDIT_LOGS: z.coerce.boolean().default(true),
    ENABLE_SWAGGER: z.coerce.boolean().default(true),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error('Invalid environment variables:');
    console.error(JSON.stringify(parsedEnv.error.format(), null, 2));
    process.exit(1);
}

const rawEnv = parsedEnv.data;

export const env = {
    ...rawEnv,
    CORS_ALLOWED_ORIGINS: rawEnv.CORS_ALLOWED_ORIGINS.split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),
};

export default env;