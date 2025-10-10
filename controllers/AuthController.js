const AuthService = require('../services/AuthService');

class AuthController {
  constructor() {
    this.authService = new AuthService();
  }

  register = async (req, res) => {
    try {
      const { email, password, name } = req.body;

      const result = await this.authService.register({ email, password, name });

      res.status(201).json({
        message: 'User created successfully',
        token: result.token,
        user: result.user
      });
    } catch (error) {
      console.error('Registration error:', error);

      if (error.message === 'User already exists') {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  login = async (req, res) => {
    try {
      const { email, password } = req.body;



      const result = await this.authService.login({ email, password });

      res.json({
        message: 'Login successful',
        token: result.token,
        user: result.user
      });
    } catch (error) {
      console.error('Login error:', error);

      if (error.message === 'Invalid credentials') {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  getMe = async (req, res) => {
    try {
      const user = await this.authService.getUserProfile(req.user.id);

      res.json({ user });
    } catch (error) {
      console.error('Get user error:', error);

      if (error.message === 'User not found') {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  getProfile = async (req, res) => {
    try {
      const user = await this.authService.getUserProfile(req.user.id);

      res.json(user);
    } catch (error) {
      console.error('Get profile error:', error);

      if (error.message === 'User not found') {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  updateProfile = async (req, res) => {
    try {
      const { name, email, weeklyGoalMinutes, proficiencyLevel, techStack, learningFocus } = req.body;

      const result = await this.authService.updateProfile(req.user.id, {
        name,
        email,
        weeklyGoalMinutes,
        proficiencyLevel,
        techStack,
        learningFocus
      });

      res.json(result);
    } catch (error) {
      console.error('Update profile error:', error);

      if (error.message === 'No valid fields to update') {
        return res.status(400).json({ error: error.message });
      }

      if (error.message.includes('email')) {
        return res.status(400).json({ error: 'Email already exists' });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  changePassword = async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;

      await this.authService.changePassword(req.user.id, currentPassword, newPassword);

      res.json({ message: 'Password changed successfully' });
    } catch (error) {
      console.error('Change password error:', error);

      if (error.message === 'Current password is incorrect') {
        return res.status(400).json({ error: error.message });
      }

      if (error.message === 'User not found') {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };
}

module.exports = AuthController;