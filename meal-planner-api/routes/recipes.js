const express = require('express');
const RecipeController = require('../controllers/RecipeController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', RecipeController.getAll);
router.get('/suggest', auth, RecipeController.suggest); // đặt trước :id
router.get('/:id', RecipeController.getWithIngredients);
router.post('/', auth, RecipeController.create);
router.post('/:id/ingredients', auth, RecipeController.addIngredient);


module.exports = router;