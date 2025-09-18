const Recipe = require('../models/Recipe');
const PantryItem = require('../models/PantryItem');
const User = require('../models/User');

class RecipeController {
  static async getAll(req, res) {
    try {
      const recipes = await Recipe.findAll();
      res.json(recipes);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi lấy công thức', error: error.message });
    }
  }

  static async getWithIngredients(req, res) {
    try {
      const recipe = await Recipe.findWithIngredients(req.params.id);
      res.json(recipe);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi lấy công thức với nguyên liệu', error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const recipeId = await Recipe.create(req.body);
      res.status(201).json({ message: 'Thêm công thức thành công', recipeId });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi thêm công thức', error: error.message });
    }
  }

  static async addIngredient(req, res) {
    try {
      await Recipe.addIngredient(req.params.id, req.body);
      res.json({ message: 'Thêm nguyên liệu thành công' });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi thêm nguyên liệu', error: error.message });
    }
  }

  static async suggest(req, res) {
    try {
      const user = await User.findById(req.user.userId);
      const pantryItems = await PantryItem.findByUser(req.user.userId);
      const pantryItemNames = pantryItems.map(item => item.name);
      const filters = {
        conditions: user.conditions,
        preferences: user.preferences,
        dislikes: user.dislikes,
        pantryItems: pantryItemNames,
        goal: user.goal,
      };
      const recipes = await Recipe.findByFilters(filters);
      res.json(recipes);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi gợi ý công thức', error: error.message });
    }
  }
}

module.exports = RecipeController;