const pool = require('../db');

class Recipe {
  static async findAll() {
    const [rows] = await pool.query('SELECT * FROM recipes');
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM recipes WHERE recipe_id = ?', [id]);
    return rows[0];
  }

  static async findWithIngredients(id) {
    const [rows] = await pool.query(`
      SELECT r.*, i.name AS ingredient_name, i.quantity, i.unit
      FROM recipes r
      LEFT JOIN ingredients i ON r.recipe_id = i.recipe_id
      WHERE r.recipe_id = ?
    `, [id]);
    return rows;
  }

  static async create(data) {
    const { name, instructions, calories, protein, carbs, fat, suitable_for, image_url, prep_time, estimated_cost } = data;
    const [result] = await pool.query(
      'INSERT INTO recipes (name, instructions, calories, protein, carbs, fat, suitable_for, image_url, prep_time, estimated_cost) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, instructions, calories, protein, carbs, fat, suitable_for, image_url, prep_time, estimated_cost]
    );
    return result.insertId;
  }

  static async addIngredient(recipeId, { name, quantity, unit }) {
    await pool.query(
      'INSERT INTO ingredients (recipe_id, name, quantity, unit) VALUES (?, ?, ?, ?)',
      [recipeId, name, quantity, unit]
    );
  }

  static async findByFilters({ conditions, preferences, dislikes, pantryItems, goal }) {
    let query = 'SELECT * FROM recipes WHERE 1=1';
    const params = [];

    if (conditions) {
      query += ' AND suitable_for LIKE ?';
      params.push(`%${conditions}%`);
    }
    if (preferences) {
      query += ' AND suitable_for LIKE ?';
      params.push(`%${preferences}%`);
    }
    if (dislikes) {
      query += ' AND suitable_for NOT LIKE ?';
      params.push(`%${dislikes}%`);
    }
    if (pantryItems && pantryItems.length > 0) {
      query += ` AND recipe_id IN (
        SELECT recipe_id FROM ingredients
        WHERE name IN (${pantryItems.map(() => '?').join(',')})
      )`;
      params.push(...pantryItems);
    }
    if (goal) {
      if (goal === 'weight-loss') query += ' AND calories < 500';
      else if (goal === 'muscle-gain') query += ' AND protein > 30';
    }

    const [rows] = await pool.query(query, params);
    return rows;
  }
}

module.exports = Recipe;