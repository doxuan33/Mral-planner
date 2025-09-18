const SharedMealPlan = require('../models/SharedMealPlan');

class ShareController {
  static async shareMealPlan(req, res) {
    try {
      const { mealPlanId, shareEmail } = req.body;
      const { shareId, shareLink } = await SharedMealPlan.create(mealPlanId, shareEmail);
      res.json({ message: 'Chia sẻ thực đơn thành công', shareId, shareLink });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi chia sẻ thực đơn', error: error.message });
    }
  }

  static async getSharedMealPlan(req, res) {
    try {
      const mealPlan = await SharedMealPlan.findByLink(req.params.shareLink);
      if (!mealPlan) return res.status(404).json({ message: 'Thực đơn không tồn tại' });
      res.json(mealPlan);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi lấy thực đơn chia sẻ', error: error.message });
    }
  }
}

module.exports = ShareController;