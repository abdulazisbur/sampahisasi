import { Router } from 'express';
import { classificationService } from '../services/classification.service.js';

const router = Router();

// GET /api/classifications - List recent classifications
router.get('/', async (req, res) => {
    try {
        const limit = Number(req.query.limit) || 10;
        const offset = Number(req.query.offset) || 0;

        const data = await classificationService.getRecent(limit, offset);
        res.json({ success: true, data });
    } catch (error) {
        console.error('Error fetching classifications:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch classifications' });
    }
});

// GET /api/classifications/:id - Get single classification
router.get('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const data = await classificationService.getById(id);

        if (!data) {
            return res.status(404).json({ success: false, error: 'Classification not found' });
        }

        res.json({ success: true, data });
    } catch (error) {
        console.error('Error fetching classification:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch classification' });
    }
});

// POST /api/classifications - Create new classification
router.post('/', async (req, res) => {
    try {
        const { itemName, wasteType, confidence, imageUrl, processingTimeMs } = req.body;

        if (!itemName || !wasteType || confidence === undefined) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields: itemName, wasteType, confidence'
            });
        }

        await classificationService.create({
            itemName,
            wasteType,
            confidence,
            imageUrl,
            processingTimeMs,
        });

        res.status(201).json({ success: true, message: 'Classification created' });
    } catch (error) {
        console.error('Error creating classification:', error);
        res.status(500).json({ success: false, error: 'Failed to create classification' });
    }
});

// DELETE /api/classifications/:id - Delete classification
router.delete('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        await classificationService.delete(id);
        res.json({ success: true, message: 'Classification deleted' });
    } catch (error) {
        console.error('Error deleting classification:', error);
        res.status(500).json({ success: false, error: 'Failed to delete classification' });
    }
});

export default router;
