const express = require('express');
const PantryController = require('../controllers/PantryController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, PantryController.addItem);
router.get('/', auth, PantryController.getByUser);
router.post('/scan', auth, PantryController.scanBarcode);

module.exports = router;