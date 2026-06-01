import Notification from '../models/Notification.js'
import ErrorHandler from '../utils/errorHandler.js'

// Get user notifications
export const getNotifications = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, isRead } = req.query

    const query = { userId: req.userId }

    if (isRead !== undefined) {
      query.isRead = isRead === 'true'
    }

    const notifications = await Notification.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })

    const total = await Notification.countDocuments(query)

    res.status(200).json({
      success: true,
      notifications,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    next(error)
  }
}

// Mark notification as read
export const markAsRead = async (req, res, next) => {
  try {
    const { id } = req.params

    const notification = await Notification.findByIdAndUpdate(
      id,
      {
        isRead: true,
        readAt: new Date(),
      },
      { new: true }
    )

    if (!notification) {
      return next(new ErrorHandler('Notification not found', 404))
    }

    res.status(200).json({
      success: true,
      message: 'Notification marked as read',
      notification,
    })
  } catch (error) {
    next(error)
  }
}

// Mark all as read
export const markAllAsRead = async (req, res, next) => {
  try {
    await Notification.updateMany(
      { userId: req.userId, isRead: false },
      {
        isRead: true,
        readAt: new Date(),
      }
    )

    res.status(200).json({
      success: true,
      message: 'All notifications marked as read',
    })
  } catch (error) {
    next(error)
  }
}

// Delete notification
export const deleteNotification = async (req, res, next) => {
  try {
    const { id } = req.params

    const notification = await Notification.findByIdAndDelete(id)

    if (!notification) {
      return next(new ErrorHandler('Notification not found', 404))
    }

    res.status(200).json({
      success: true,
      message: 'Notification deleted',
    })
  } catch (error) {
    next(error)
  }
}

// Get unread count
export const getUnreadCount = async (req, res, next) => {
  try {
    const count = await Notification.countDocuments({
      userId: req.userId,
      isRead: false,
    })

    res.status(200).json({
      success: true,
      count,
    })
  } catch (error) {
    next(error)
  }
}

export default {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  getUnreadCount,
}
