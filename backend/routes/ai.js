// routes/ai.js
const express = require('express');
const router = express.Router();
const { chat, recommend } = require('../controllers/aiController');
const { aiRateLimiter } = require('../middleware/rateLimiter');

router.post('/chat', aiRateLimiter, chat);
router.post('/recommend', aiRateLimiter, recommend);

module.exports = router;
