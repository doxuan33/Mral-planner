const pool = require('../db');

class GroceryList {
  static async create({ user_id, meal_plan_id, item_name, quantity, unit }) {
    const [result] = await pool.query(
      'INSERT INTO grocery_lists (user_id, meal_plan_id, item_name, quantity, unit) VALUES (?, ?, ?, ?, ?)',
      [user_id, meal_plan_id, item_name, quantity, unit]
    );
    return result.insertId;
  }

  static async findByUser(userId) {
    const [rows] = await pool.query('SELECT * FROM grocery_lists WHERE user_id = ?', [userId]);
    return rows;
  }

  static async generateFromMealPlan(mealPlanId) {
    const [rows] = await pool.query(`
      SELECT i.name, SUM(i.quantity * mp.serving_size) as quantity, i.unit
      FROM ingredients i
      JOIN meal_plans mp ON i.recipe_id = mp.recipe_id
      WHERE mp.meal_plan_id = ?
      GROUP BY i.name, i.unit
    `, [mealPlanId]);
    return rows;
  }
}

module.exports = GroceryList;