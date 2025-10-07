const AuthService = require('../services/AuthService');
const UserRepository = require('../repositories/UserRepository');

const authService = new AuthService();
const userRepository = new UserRepository();

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');

    if (!authHeader) {
      return res.status(401).json({ error: 'No authorization header' });
    }

    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Invalid authorization format. Expected: Bearer <token>' });
    }

    const token = authHeader.replace('Bearer ', '').trim();

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = authService.verifyToken(token);

    if (!decoded.userId) {
      return res.status(401).json({ error: 'Invalid token payload' });
    }

    const user = await userRepository.findById(decoded.userId, {
      attributes: ['id', 'email', 'name']
    });

    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    res.status(401).json({ error: error.message || 'Token is not valid' });
  }
};

module.exports = authMiddleware;