import { Router } from 'express';
import { authService } from '../services/auth.service.js';

const router = Router();

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, error: 'Email and password are required' });
        }

        const result = await authService.login(email, password);
        res.json({ success: true, data: result });
    } catch (error: any) {
        res.status(401).json({ success: false, error: error.message });
    }
});

// Register (for demo/admin setup)
router.post('/register', async (req, res) => {
    try {
        const { email, password, name, role } = req.body;
        if (!email || !password || !name) {
            return res.status(400).json({ success: false, error: 'Missing required fields' });
        }

        const result = await authService.register(email, password, name, role);
        res.json({ success: true, data: result });
    } catch (error: any) {
        res.status(400).json({ success: false, error: error.message });
    }
});

// Verify Token / Get User
router.get('/me', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ success: false, error: 'No token provided' });
        }

        const decoded = authService.verifyToken(token);
        if (!decoded) {
            return res.status(401).json({ success: false, error: 'Invalid token' });
        }

        res.json({ success: true, data: decoded });
    } catch (error) {
        res.status(401).json({ success: false, error: 'Invalid token' });
    }
});

export const authRouter = router;
