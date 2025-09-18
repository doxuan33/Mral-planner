const pool = require('../db');

class PantryItem {
  static async create({ user_id, name, quantity, unit }) {
    const [result] = await pool.query(
      'INSERT INTO pantry_items (user_id, name, quantity, unit) VALUES (?, ?, ?, ?)',
      [user_id, name, quantity, unit]
    );
    return result.insertId;
  }

  static async findByUser(userId) {
    const [rows] = await pool.query('SELECT * FROM pantry_items WHERE user_id = ?', [userId]);
    return rows;
  }

  static async addFromBarcode(userId, barcodeData) {
    // Simulated barcode data parsing (replace with actual barcode API)
    const { name, quantity, unit } = barcodeData;
    return this.create({ user_id: userId, name, quantity, unit });
  }
}

module.exports = PantryItem;