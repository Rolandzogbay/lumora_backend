import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import pinoHttp from 'pino-http';
import logger from './config/logger.js';
import { globalRateLimiter } from './middlewares/ratelimit.middleware.js';
import notFoundMiddleware from './middlewares/notfound.middleware.js';
import errorMiddleware from './middlewares/errors.middleware.js';
import env from './config/env.js';

const app = express();

const isProduction = env.NODE_ENV === 'production';
const allowedOrigins = env.CORS_ALLOWED_ORIGINS || [];

app.use(
    helmet({
        crossOriginResourcePolicy: false,
    })
);

app.use(
    cors({
        origin(origin, callback) {
            // Allow non-browser tools like Postman/cURL
            if (!origin) return callback(null, true);

            if (allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error('CORS policy does not allow this origin.'));
        },
        credentials: true,
    })
);

app.use(
    pinoHttp({
        logger,
        enabled: env.REQUEST_LOGGING_ENABLED,
    })
);
app.use(globalRateLimiter);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());

/**
 * Health check
 */
app.get('/health', (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'Lumora Auth API is running',
        environment: env.NODE_ENV,
        timestamp: new Date().toISOString(),
    });
});

/**
 * Root route
 */
app.get('/', (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'Welcome to Lumora Auth API',
        version: env.APP_VERSION || '1.0.0',
        environment: env.NODE_ENV,
    });
});

/**
 * API base route
 */
app.get('/api/v1', (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'Lumora Auth API v1',
    });
});

/**
 * 404 handler
 */
app.use(notFoundMiddleware);

/**
 * Global error handler
 */
app.use(errorMiddleware);

export default app;