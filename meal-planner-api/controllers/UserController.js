const User = require('../models/User');
const jwt = require('jsonwebtoken');

class UserController {
  static async register(req, res) {
    try {
      const userId = await User.create(req.body);
      res.status(201).json({ message: 'Đăng ký thành công', userId });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi đăng ký', error: error.message });
    }
  }

  static async login(req, res) {
    const { email, password } = req.body;
    try {
      const user = await User.findByEmail(email);
      if (!user) return res.status(401).json({ message: 'Email không tồn tại' });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(401).json({ message: 'Mật khẩu sai' });

      const token = jwt.sign({ userId: user.user_id }, process.env.JWT_SECRET, { expiresIn: '1h' });
      res.json({ token, userId: user.user_id });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi đăng nhập', error: error.message });
    }
  }

  static async getProfile(req, res) {
    try {
      const user = await User.findById(req.user.userId);
      if (!user) return res.status(404).json({ message: 'Người dùng không tồn tại' });
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: 'Lỗi lấy thông tin người dùng', error: error.message });
    }
  }

  static async updateProfile(req, res) {
    try {
      await User.update(req.user.userId, req.body);
      res.json({ message: 'Cập nhật thông tin sức khỏe thành công' });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi cập nhật', error: error.message });
    }
  }
}

module.exports = UserController;