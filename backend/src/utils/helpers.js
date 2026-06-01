// Format currency
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
  }).format(amount);
};

// Calculate simple interest
export const calculateSimpleInterest = (principal, rate, time) => {
  return (principal * rate * time) / 100;
};

// Calculate compound interest
export const calculateCompoundInterest = (principal, rate, time, compounds = 1) => {
  return principal * Math.pow(1 + rate / (100 * compounds), compounds * time) - principal;
};

// Calculate daily interest
export const calculateDailyInterest = (principal, rate, days) => {
  return (principal * rate * days) / (100 * 365);
};

// Generate transaction ID
export const generateTransactionId = () => {
  return `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Format date
export const formatDate = (date, format = 'DD/MM/YYYY') => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();

  return format.replace('DD', day).replace('MM', month).replace('YYYY', year);
};

// Calculate days between dates
export const daysBetween = (date1, date2) => {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round(Math.abs((date1 - date2) / oneDay));
};

// Validate phone number
export const isValidPhone = (phone) => {
  return /^[0-9]{10}$/.test(phone.replace(/\D/g, ''));
};

// Validate email
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Generate random OTP
export const generateOTP = (length = 6) => {
  return Math.floor(Math.random() * Math.pow(10, length))
    .toString()
    .padStart(length, '0');
};

export default {
  formatCurrency,
  calculateSimpleInterest,
  calculateCompoundInterest,
  calculateDailyInterest,
  generateTransactionId,
  formatDate,
  daysBetween,
  isValidPhone,
  isValidEmail,
  generateOTP,
};
