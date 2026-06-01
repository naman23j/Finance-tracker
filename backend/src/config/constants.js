export const INTEREST_TYPES = {
  SIMPLE: 'simple',
  COMPOUND: 'compound',
  DAILY: 'daily',
  MONTHLY: 'monthly',
  YEARLY: 'yearly',
};

export const LENDING_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  OVERDUE: 'overdue',
  DEFAULTED: 'defaulted',
};

export const PAYMENT_METHODS = {
  CASH: 'cash',
  UPI: 'upi',
  BANK_TRANSFER: 'bank_transfer',
  CHEQUE: 'cheque',
  ONLINE: 'online',
};

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

export const REMINDER_METHODS = {
  WHATSAPP: 'whatsapp',
  SMS: 'sms',
  EMAIL: 'email',
  NOTIFICATION: 'notification',
};

export const REMINDER_STATUS = {
  PENDING: 'pending',
  SENT: 'sent',
  FAILED: 'failed',
};

export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  STAFF: 'staff',
  USER: 'user',
};

export const NOTIFICATION_TYPES = {
  UPCOMING_DUE: 'upcoming_due',
  OVERDUE_ACCOUNT: 'overdue_account',
  NEW_PAYMENT: 'new_payment',
  REMINDER_SENT: 'reminder_sent',
  INTEREST_ADDED: 'interest_added',
  PAYMENT_COMPLETED: 'payment_completed',
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};
