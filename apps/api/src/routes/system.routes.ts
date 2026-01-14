import { Router } from 'express';
import { systemService } from '../services/system.service.js';

const router = Router();

// GET /api/system/status - Get all service statuses
router.get('/status', async (req, res) => {
    try {
        const data = await systemService.getStatus();
        res.json({ success: true, data });
    } catch (error) {
        console.error('Error fetching system status:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch system status' });
    }
});

// GET /api/system/model - Get active AI model
router.get('/model', async (req, res) => {
    try {
        const data = await systemService.getActiveModel();
        res.json({ success: true, data });
    } catch (error) {
        console.error('Error fetching model:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch model' });
    }
});

// GET /api/system/models - Get all AI models
router.get('/models', async (req, res) => {
    try {
        const data = await systemService.getAllModels();
        res.json({ success: true, data });
    } catch (error) {
        console.error('Error fetching models:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch models' });
    }
});

// POST /api/system/health - Health check endpoint
router.post('/health', async (req, res) => {
    try {
        const { serviceName, status, latencyMs } = req.body;
        await systemService.updateStatus(serviceName, status, latencyMs);
        res.json({ success: true, message: 'Status updated' });
    } catch (error) {
        console.error('Error updating status:', error);
        res.status(500).json({ success: false, error: 'Failed to update status' });
    }
});

export default router;
