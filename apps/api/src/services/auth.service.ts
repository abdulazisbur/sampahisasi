import { eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { users } from '../db/schema.js';
import bcryptPkg from 'bcryptjs';
import jwtPkg from 'jsonwebtoken';

// CommonJS default exports
const bcrypt = bcryptPkg;
const jwt = jwtPkg;

const SALT_ROUNDS = 10;
// Do not hardcode a fallback secret here. Startup will ensure a secret is provided.
const JWT_SECRET = process.env.JWT_SECRET || process.env.BETTER_AUTH_SECRET || '';

export const authService = {
    // Register new user
    async register(email: string, password: string, name: string, role: string = 'user') {
        // Check if user exists
        const existingUser = await db.select().from(users).where(eq(users.email, email)).limit(1);
        if (existingUser.length > 0) {
            throw new Error('Email already registered');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        // Create user
        const [result] = await db.insert(users).values({
            email,
            password: hashedPassword,
            name,
            role, // 'admin', 'operator', 'user'
            emailVerified: false,
            createdAt: new Date(),
            updatedAt: new Date()
        });

        return { id: result.insertId, email, name, role };
    },

    // Login user
    async login(email: string, password: string) {
        // Find user
        const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
        if (!user) {
            throw new Error('Invalid email or password');
        }

        // Verify password
        const isValid = await bcrypt.compare(password, user.password || '');
        if (!isValid) {
            throw new Error('Invalid email or password');
        }

        // Generate Token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        return {
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role
            },
            token
        };
    },

    // Get current user (verify token)
    verifyToken(token: string) {
        try {
            return jwt.verify(token, JWT_SECRET);
        } catch (error) {
            return null;
        }
    }
};
