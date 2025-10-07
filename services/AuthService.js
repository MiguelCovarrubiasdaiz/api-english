const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserRepository = require('../repositories/UserRepository');

class AuthService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async register(userData) {
    const { email, password, name } = userData;

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = await this.userRepository.create({
      email,
      password: hashedPassword,
      name
    });

    // Generate token
    const token = this.generateToken(user.id);

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  }

  async login(credentials) {
    const { email, password } = credentials;

    // Find user by email
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    // Generate token
    const token = this.generateToken(user.id);

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  }

  async getUserProfile(userId) {
    const user = await this.userRepository.findByIdWithProfile(userId);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async updateProfile(userId, updateData) {
    const { name, email, weeklyGoalMinutes, proficiencyLevel, techStack, learningFocus } = updateData;

    const profileData = {};
    if (name) profileData.name = name;
    if (email) {
      // Check if email is already in use by another user
      const existingUser = await this.userRepository.findByEmail(email);
      if (existingUser && existingUser.id !== userId) {
        throw new Error('Email already exists');
      }
      profileData.email = email;
    }
    if (weeklyGoalMinutes !== undefined) profileData.weeklyGoalMinutes = weeklyGoalMinutes;
    if (proficiencyLevel) profileData.proficiencyLevel = proficiencyLevel;
    if (techStack) profileData.techStack = techStack;
    if (learningFocus) profileData.learningFocus = learningFocus;

    if (Object.keys(profileData).length === 0) {
      throw new Error('No valid fields to update');
    }

    const updated = await this.userRepository.updateProfile(userId, profileData);
    if (!updated) {
      throw new Error('Failed to update profile');
    }

    return { message: 'Profile updated successfully' };
  }

  async changePassword(userId, currentPassword, newPassword) {
    // Get user with password
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Verify current password
    const isValidPassword = await bcrypt.compare(currentPassword, user.password);
    if (!isValidPassword) {
      throw new Error('Current password is incorrect');
    }

    // Hash new password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update password
    const updated = await this.userRepository.updateProfile(userId, { password: hashedPassword });
    if (!updated) {
      throw new Error('Failed to update password');
    }

    return { message: 'Password changed successfully' };
  }

  generateToken(userId) {
    return jwt.sign(
      { userId },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new Error('Token has expired');
      }
      if (error.name === 'JsonWebTokenError') {
        throw new Error('Invalid token format');
      }
      if (error.name === 'NotBeforeError') {
        throw new Error('Token not yet valid');
      }
      throw new Error('Invalid token');
    }
  }
}

module.exports = AuthService;