import 'dotenv/config';
import { Pool, neonConfig } from '@neondatabase/serverless';
import ws from 'ws';

if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is missing in environment variables.');
}

neonConfig.webSocketConstructor = ws;

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: Number(process.env.DB_POOL_MAX || 20),
    idleTimeoutMillis: Number(process.env.DB_POOL_IDLE_TIMEOUT_MS || 10000),
    connectionTimeoutMillis: Number(
        process.env.DB_POOL_CONNECTION_TIMEOUT_MS || 10000
    ),
});

pool.on('connect', () => {
    console.log('PostgreSQL connected successfully.');
});

pool.on('error', (error) => {
    console.error('Unexpected PostgreSQL pool error:', error);
});

export async function query(text, params = []) {
    return pool.query(text, params);
}

export async function getClient() {
    return pool.connect();
}

export async function closePool() {
    await pool.end();
}