const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/bookingController');

router.post('/', ctrl.createBooking);
router.get('/slots', ctrl.getAvailableSlots);
router.get('/:id', ctrl.getBooking);
router.patch('/:id/cancel', ctrl.cancelBooking);

module.exports = router;
