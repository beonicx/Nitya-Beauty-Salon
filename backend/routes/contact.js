// routes/contact.js
const express = require('express');
const router = express.Router();
const { sendContact, validateContact, getTestimonials } = require('../controllers/contactController');

router.post('/', validateContact, sendContact);
router.get('/testimonials', getTestimonials);

module.exports = router;
