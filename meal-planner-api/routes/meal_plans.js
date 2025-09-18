const express = require('express');
const MealPlanController = require('../controllers/MealPlanController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, MealPlanController.getByUser);
router.post('/', auth, MealPlanController.create);
router.get('/calories', auth, MealPlanController.trackCalories);
router.get('/export-pdf', auth, MealPlanController.exportPDF);

module.exports = router;