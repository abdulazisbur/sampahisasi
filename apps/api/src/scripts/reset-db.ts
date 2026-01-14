import { db, pool } from '../db/index.js';
import { sql } from 'drizzle-orm';

async function reset() {
    console.log('🗑️  Dropping all tables...');

    try {
        // Disable foreign key checks to allow dropping tables in any order
        await db.execute(sql`SET FOREIGN_KEY_CHECKS = 0`);

        const tables = [
            'users',
            'sessions',
            'accounts',
            'classifications',
            'daily_statistics',
            'system_status',
            'ai_models',
        ];

        for (const table of tables) {
            await db.execute(sql.raw(`DROP TABLE IF EXISTS \`${table}\``));
            console.log(`   - Dropped ${table}`);
        }

        // Re-enable foreign key checks
        await db.execute(sql`SET FOREIGN_KEY_CHECKS = 1`);

        console.log('✅ Database reset complete!');
    } catch (error) {
        console.error('❌ Error resetting database:', error);
    } finally {
        await pool.end();
    }
}

reset();
