const GroceryList = require('../models/GroceryList');

class GroceryListController {
  static async create(req, res) {
    try {
      const groceryListId = await GroceryList.create({ ...req.body, user_id: req.user.userId });
      res.status(201).json({ message: 'Thêm danh sách mua sắm thành công', groceryListId });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi thêm danh sách mua sắm', error: error.message });
    }
  }

  static async getByUser(req, res) {
    try {
      const groceryList = await GroceryList.findByUser(req.user.userId);
      res.json(groceryList);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi lấy danh sách mua sắm', error: error.message });
    }
  }

  static async generateFromMealPlan(req, res) {
    try {
      const items = await GroceryList.generateFromMealPlan(req.params.mealPlanId);
      for (const item of items) {
        await GroceryList.create({
          user_id: req.user.userId,
          meal_plan_id: req.params.mealPlanId,
          item_name: item.name,
          quantity: item.quantity,
          unit: item.unit,
        });
      }
      res.json({ message: 'Tạo danh sách mua sắm thành công', items });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi tạo danh sách mua sắm', error: error.message });
    }
  }
}

module.exports = GroceryListController;