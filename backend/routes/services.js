// ============ routes/services.js ============
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/serviceController');

router.get('/', ctrl.getServices);
router.get('/:id', ctrl.getService);
router.post('/', ctrl.createService);
router.put('/:id', ctrl.updateService);
router.delete('/:id', ctrl.deleteService);

module.exports = router;
