const pool = require('../db');

class MealPlan {
  static async findByUser(userId) {
    const [rows] = await pool.query(`
      SELECT mp.*, r.name AS recipe_name
      FROM meal_plans mp
      LEFT JOIN recipes r ON mp.recipe_id = r.recipe_id
      WHERE mp.user_id = ?
    `, [userId]);
    return rows;
  }

  static async create({ user_id, date, meal_type, recipe_id, serving_size, total_calories }) {
    const [result] = await pool.query(
      'INSERT INTO meal_plans (user_id, date, meal_type, recipe_id, serving_size, total_calories) VALUES (?, ?, ?, ?, ?, ?)',
      [user_id, date, meal_type, recipe_id, serving_size, total_calories]
    );
    return result.insertId;
  }

  static async getCalorieSummary(userId, date) {
    const [rows] = await pool.query(`
      SELECT meal_type, SUM(total_calories) as total_calories
      FROM meal_plans
      WHERE user_id = ? AND date = ?
      GROUP BY meal_type
    `, [userId, date]);
    return rows;
  }
}

module.exports = MealPlan;