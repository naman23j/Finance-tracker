import User from '../models/User.js';
import ErrorHandler from '../utils/errorHandler.js';
import { generateToken } from '../utils/jwt.js';
import { sendEmail } from '../utils/email.js';
import { generateOTP } from '../utils/helpers.js';
import crypto from 'crypto';

// Register user
export const register = async (req, res, next) => {
  try {
    const { name, email, phone, password, confirmPassword, businessName } = req.body;

    // Validation
    if (!name || !email || !phone || !password) {
      return next(new ErrorHandler('Please provide all required fields', 400));
    }

    if (password !== confirmPassword) {
      return next(new ErrorHandler('Passwords do not match', 400));
    }

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return next(new ErrorHandler('User with this email or phone already exists', 409));
    }

    // Create user
    const user = await User.create({
      name,
      email,
      phone,
      password,
      businessName,
    });

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
      token,
    });
  } catch (error) {
    next(error);
  }
};

// Login user
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new ErrorHandler('Please provide email and password', 400));
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return next(new ErrorHandler('Invalid email or password', 401));
    }

    const isPasswordValid = await user.matchPassword(password);

    if (!isPasswordValid) {
      return next(new ErrorHandler('Invalid email or password', 401));
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        businessName: user.businessName,
      },
      token,
    });
  } catch (error) {
    next(error);
  }
};

// Get current user
export const getCurrentUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return next(new ErrorHandler('User not found', 404));
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Update user profile
export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, businessName, address, preferences } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        name,
        phone,
        businessName,
        address,
        preferences,
        updatedAt: new Date(),
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Forgot password
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return next(new ErrorHandler('User not found', 404));
    }

    const otp = generateOTP();
    const otpExpire = Date.now() + 10 * 60 * 1000; // 10 minutes

    user.passwordResetToken = crypto.createHash('sha256').update(otp).digest('hex');
    user.passwordResetExpire = otpExpire;
    await user.save();

    // Send email with OTP
    await sendEmail({
      email: user.email,
      subject: 'Password Reset OTP',
      html: `
        <h2>Finance Tracker - Password Reset</h2>
        <p>Your OTP is: <strong>${otp}</strong></p>
        <p>This OTP is valid for 10 minutes.</p>
      `,
    });

    res.status(200).json({
      success: true,
      message: 'OTP sent to your email',
    });
  } catch (error) {
    next(error);
  }
};

// Reset password
export const resetPassword = async (req, res, next) => {
  try {
    const { email, otp, newPassword, confirmPassword } = req.body;

    if (newPassword !== confirmPassword) {
      return next(new ErrorHandler('Passwords do not match', 400));
    }

    const resetToken = crypto.createHash('sha256').update(otp).digest('hex');

    const user = await User.findOne({
      email,
      passwordResetToken: resetToken,
      passwordResetExpire: { $gt: Date.now() },
    });

    if (!user) {
      return next(new ErrorHandler('Invalid or expired OTP', 400));
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpire = undefined;
    await user.save();

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Password reset successful',
      token,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  register,
  login,
  getCurrentUser,
  updateProfile,
  forgotPassword,
  resetPassword,
};
