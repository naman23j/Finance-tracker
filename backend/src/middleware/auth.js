import jwt from 'jsonwebtoken';
import ErrorHandler from '../utils/errorHandler.js';

export const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return next(new ErrorHandler('No token provided', 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    return next(new ErrorHandler('Invalid or expired token', 401));
  }
};

export const adminMiddleware = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return next(new ErrorHandler('Admin access required', 403));
  }
  next();
};

export default { authMiddleware, adminMiddleware };
