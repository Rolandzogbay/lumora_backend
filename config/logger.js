import pino from 'pino';
import pretty from 'pino-pretty';
import env from './env.js';

const isProduction = env.NODE_ENV === 'production';

const stream = isProduction
    ? process.stdout
    : pretty({
        colorize: true,
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname',
    });

const logger = pino(
    {
        level: env.LOG_LEVEL || 'info',

        base: {
            app: env.APP_NAME,
            version: env.APP_VERSION,
            env: env.NODE_ENV,
        },

        timestamp: pino.stdTimeFunctions.isoTime,

        redact: {
            paths: [
                'req.headers.authorization',
                'req.headers.cookie',
                'res.headers["set-cookie"]',
                'password',
                'token',
                'accessToken',
                'refreshToken',
            ],
            censor: '[REDACTED]',
        },
    },
    stream
);

export const logInfo = (message, meta = {}) => {
    logger.info(meta, message);
};

export const logError = (message, meta = {}) => {
    logger.error(meta, message);
};

export const logWarn = (message, meta = {}) => {
    logger.warn(meta, message);
};

export const logDebug = (message, meta = {}) => {
    logger.debug(meta, message);
};

export default logger;