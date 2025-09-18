const MealPlan = require('../models/MealPlan');
const { generatePDF } = require('../utils/pdfGenerator');

class MealPlanController {
  static async getByUser(req, res) {
    try {
      const mealPlans = await MealPlan.findByUser(req.user.userId);
      res.json(mealPlans);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi lấy kế hoạch bữa ăn', error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const mealPlanId = await MealPlan.create({ ...req.body, user_id: req.user.userId });
      res.status(201).json({ message: 'Thêm kế hoạch bữa ăn thành công', mealPlanId });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi thêm kế hoạch bữa ăn', error: error.message });
    }
  }

  static async trackCalories(req, res) {
    try {
      const { date } = req.query;
      const summary = await MealPlan.getCalorieSummary(req.user.userId, date);
      res.json(summary);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi theo dõi calo', error: error.message });
    }
  }

  static async exportPDF(req, res) {
    try {
      const mealPlans = await MealPlan.findByUser(req.user.userId);
      const pdfBuffer = await generatePDF(mealPlans);
      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=meal_plan.pdf',
      });
      res.send(pdfBuffer);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi xuất PDF', error: error.message });
    }
  }
}

module.exports = MealPlanController;