import 'dotenv/config';
import http from 'http';
import app from './index.js';
import env from './config/env.js';
import logger from './config/logger.js';
import { pool, closePool } from './config/db.js';

const PORT = Number(env.PORT || 5000);
const HOST = env.HOST || '0.0.0.0';

const server = http.createServer(app);

async function startServer() {
    try {
        const client = await pool.connect();
        await client.query('SELECT 1');
        client.release();

        server.listen(PORT, HOST, () => {
            logger.info(`Auth API running on http://${HOST}:${PORT}`);
            logger.info(`Environment: ${env.NODE_ENV}`);
        });
    } catch (error) {
        logger.info('Failed to start server.');

        logger.info('Database connection could not be established.');
        logger.info('Possible causes: wrong DATABASE_URL, blocked network, VPN/proxy, or unreachable Neon host.');
        logger.info(error);
        process.exit(1);
    }
}

async function shutdown(signal) {
    logger.info(`${signal} received. Shutting down gracefully...`);

    server.close(async (serverError) => {
        if (serverError) {
            logger.info('Error while closing HTTP server:', serverError);
            process.exit(1);
        }

        try {
            await closePool();
            logger.info('PostgreSQL pool closed.');
            process.exit(0);
        } catch (dbError) {
            logger.info('Error while closing PostgreSQL pool:', dbError);
            process.exit(1);
        }
    });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

process.on('unhandledRejection', (reason) => {
    logger.info('Unhandled Rejection:', reason);
});

process.on('uncaughtException', (error) => {
    logger.info('Uncaught Exception:', error);
    process.exit(1);
});

startServer();