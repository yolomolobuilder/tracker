import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

// Database connection configuration
const connectionString = process.env.DATABASE_URL || '';

if (!connectionString) {
  console.warn('DATABASE_URL not configured. Database features will be unavailable.');
}

// Create postgres client with connection pooling
const client = postgres(connectionString, {
  max: 10,
  idle_timeout: 20,
  connect_timeout: 5,
});

// Create drizzle instance
export const db = drizzle(client);

// Export the postgres client for raw queries if needed
export { client as postgresClient };

// Type inference helpers
export type DbClient = typeof db;
