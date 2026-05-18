const express = require('express');
const router = express.Router();
const { GalleryItem } = require('../models/GalleryItem');

// GET /api/gallery?page=1&limit=12&category=Hair
router.get('/', async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(24, parseInt(req.query.limit) || 12);
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }

    const [items, total] = await Promise.all([
      GalleryItem.find(filter).sort({ featured: -1, createdAt: -1 }).skip(skip).limit(limit),
      GalleryItem.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: items,
      pagination: {
        page, limit, total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
