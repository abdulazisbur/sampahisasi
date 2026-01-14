import 'dotenv/config';
import { db } from '../db';
import { users } from '../db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@sampahisasi.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_PASSWORD) {
    console.error('ERROR: ADMIN_PASSWORD not set. Set ADMIN_PASSWORD env var to a strong password before running this script.');
    process.exit(1);
}

async function seedAdmin() {
    console.log('🌱 Seeding admin user...');

    try {
        // Check if admin exists
        const [existing] = await db.select().from(users).where(eq(users.email, ADMIN_EMAIL));

        if (existing) {
            console.log('⚠️ Admin user already exists');
            process.exit(0);
        }

        // Hash password (ensure non-null for TypeScript)
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD as string, 10);

        // Insert admin
        await db.insert(users).values({
            email: ADMIN_EMAIL,
            password: hashedPassword,
            name: 'System Administrator',
            role: 'admin',
            emailVerified: true,
            createdAt: new Date(),
            updatedAt: new Date()
        });

        console.log('✅ Admin user created successfully');
        console.log(`📧 Email: ${ADMIN_EMAIL}`);

    } catch (error) {
        console.error('❌ Error seeding admin:', error);
        process.exit(1);
    }

    process.exit(0);
}

seedAdmin();
