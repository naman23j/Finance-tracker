// Format currency in Indian Rupees
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
  }).format(amount || 0)
}

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

// Calculate days between dates
export const daysBetween = (date1, date2) => {
  const oneDay = 24 * 60 * 60 * 1000
  return Math.round(Math.abs((date1 - date2) / oneDay))
}

// Check if date is overdue
export const isOverdue = (dueDate) => {
  return new Date(dueDate) < new Date()
}

// Validate email
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Validate phone number
export const isValidPhone = (phone) => {
  return /^[0-9]{10}$/.test(phone.replace(/\D/g, ''))
}

export default {
  formatCurrency,
  formatDate,
  daysBetween,
  isOverdue,
  isValidEmail,
  isValidPhone,
}
