import { Router } from 'express';
import { statisticsService } from '../services/statistics.service.js';

const router = Router();

// GET /api/statistics/summary - Dashboard stat cards data
router.get('/summary', async (req, res) => {
    try {
        const data = await statisticsService.getSummary();
        res.json({ success: true, data });
    } catch (error) {
        console.error('Error fetching summary:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch summary' });
    }
});

// GET /api/statistics/daily - Daily breakdown
router.get('/daily', async (req, res) => {
    try {
        const days = Number(req.query.days) || 7;
        const data = await statisticsService.getDaily(days);
        res.json({ success: true, data });
    } catch (error) {
        console.error('Error fetching daily stats:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch daily stats' });
    }
});

// GET /api/statistics/weekly - Weekly trend for charts
router.get('/weekly', async (req, res) => {
    try {
        const data = await statisticsService.getWeeklyTrend();
        res.json({ success: true, data });
    } catch (error) {
        console.error('Error fetching weekly trend:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch weekly trend' });
    }
});

export default router;
