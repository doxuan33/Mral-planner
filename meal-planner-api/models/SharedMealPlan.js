const pool = require('../db');

class SharedMealPlan {
  static async create(mealPlanId, shareEmail) {
    const { v4: uuidv4 } = await import('uuid');
    const shareLink = uuidv4();
    const [result] = await pool.query(
      'INSERT INTO shared_meal_plans (meal_plan_id, share_link, share_email) VALUES (?, ?, ?)',
      [mealPlanId, shareLink, shareEmail]
    );
    return { shareId: result.insertId, shareLink };
  }

  static async findByLink(shareLink) {
    const [rows] = await pool.query(`
      SELECT smp.*, mp.*, r.name AS recipe_name
      FROM shared_meal_plans smp
      JOIN meal_plans mp ON smp.meal_plan_id = mp.meal_plan_id
      JOIN recipes r ON mp.recipe_id = r.recipe_id
      WHERE smp.share_link = ?
    `, [shareLink]);
    return rows[0];
  }
}

module.exports = SharedMealPlan;