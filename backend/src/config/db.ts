import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from '../db/schema.js';

// In Vercel, environment variables are available directly
// In local development, dotenv loads them
if (typeof process !== 'undefined' && process.env.NODE_ENV !== 'production') {
  const dotenv = await import('dotenv');
  const path = await import('path');
  const envPath = process.cwd().endsWith('backend') 
    ? path.resolve(process.cwd(), '.env') 
    : path.resolve(process.cwd(), 'backend', '.env');
  dotenv.default.config({ path: envPath });
}

// Use POSTGRES_URL (Supabase) or DATABASE_URL as fallback
const rawConnectionString = process.env.POSTGRES_URL || process.env.DATABASE_URL;
const connectionString = rawConnectionString?.trim().replace(/^['"]|['"]$/g, '');
if (!connectionString) {
  throw new Error('Database connection string not found. Set POSTGRES_URL or DATABASE_URL.');
}

const isLocal = connectionString.includes('localhost') || connectionString.includes('127.0.0.1');
const queryClient = postgres(connectionString, {
  prepare: false,
  ssl: isLocal ? false : 'require',
});
export const db = drizzle(queryClient, { schema });
