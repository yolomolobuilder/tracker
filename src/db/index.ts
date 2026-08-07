import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL || '';

// Fallback for local dev if DATABASE_URL is missing
if (!connectionString) {
  console.warn('⚠️  DATABASE_URL not found. Database features will be disabled.');
}

const client = connectionString ? postgres(connectionString) : null;

export const db = client ? drizzle(client, { schema }) : null;
export { schema };
