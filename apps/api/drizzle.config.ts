import { defineConfig } from 'drizzle-kit';
import 'dotenv/config';

export default defineConfig({
    schema: './src/db/schema.ts',
    out: './src/db/migrations',
    dialect: 'mysql',
    dbCredentials: {
        host: process.env.DB_HOST || '127.0.0.1',
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER || 'root',
        database: process.env.DB_NAME || 'sampahisasi',
        // Only include password if it is set (fixes empty password error)
        ...(process.env.DB_PASSWORD ? { password: process.env.DB_PASSWORD } : {}),
    },
});
