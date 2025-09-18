const PantryItem = require('../models/PantryItem');
const { scanBarcode } = require('../utils/barcodeScanner');

class PantryController {
  static async addItem(req, res) {
    try {
      const pantryItemId = await PantryItem.create({ ...req.body, user_id: req.user.userId });
      res.status(201).json({ message: 'Thêm nguyên liệu pantry thành công', pantryItemId });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi thêm nguyên liệu pantry', error: error.message });
    }
  }

  static async getByUser(req, res) {
    try {
      const pantryItems = await PantryItem.findByUser(req.user.userId);
      res.json(pantryItems);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi lấy danh sách pantry', error: error.message });
    }
  }

  static async scanBarcode(req, res) {
    try {
      const barcodeData = await scanBarcode(req.body.barcode);
      const pantryItemId = await PantryItem.addFromBarcode(req.user.userId, barcodeData);
      res.json({ message: 'Thêm nguyên liệu từ mã vạch thành công', pantryItemId });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi quét mã vạch', error: error.message });
    }
  }
}

module.exports = PantryController;