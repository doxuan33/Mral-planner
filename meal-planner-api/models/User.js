const pool = require('../db');
const bcrypt = require('bcryptjs');

class User {
  static async create({ email, password, height, weight, age, goal, conditions, preferences, dislikes }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (email, password, height, weight, age, goal, conditions, preferences, dislikes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [email, hashedPassword, height, weight, age, goal, conditions, preferences, dislikes]
    );
    return result.insertId;
  }

  static async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM users WHERE user_id = ?', [id]);
    return rows[0];
  }

  static async update(id, data) {
    const { height, weight, age, goal, conditions, preferences, dislikes } = data;
    await pool.query(
      'UPDATE users SET height = ?, weight = ?, age = ?, goal = ?, conditions = ?, preferences = ?, dislikes = ? WHERE user_id = ?',
      [height, weight, age, goal, conditions, preferences, dislikes, id]
    );
  }
}

module.exports = User;