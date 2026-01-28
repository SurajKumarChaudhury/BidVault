import express from 'express';
import { getAllItems, getItemById } from '../data/auctionItems.js';

const router = express.Router();

/**
 * GET /api/items
 * Returns a list of all auction items
 */
router.get('/', (req, res) => {
    try {
        const items = getAllItems();
        res.json({
            success: true,
            count: items.length,
            items
        });
    } catch (error) {
        console.error('[API] Error fetching items:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch auction items'
        });
    }
});

/**
 * GET /api/items/:id
 * Returns a single auction item by ID
 */
router.get('/:id', (req, res) => {
    try {
        const item = getItemById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                error: 'Item not found'
            });
        }

        res.json({
            success: true,
            item
        });
    } catch (error) {
        console.error('[API] Error fetching item:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch auction item'
        });
    }
});

export default router;
