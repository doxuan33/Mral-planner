const express = require('express');
const GroceryListController = require('../controllers/GroceryListController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, GroceryListController.create);
router.get('/', auth, GroceryListController.getByUser);
router.post('/generate/:mealPlanId', auth, GroceryListController.generateFromMealPlan);

module.exports = router;