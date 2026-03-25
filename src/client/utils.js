// Utility functions

/**
 * Creates a debounced function that delays invoking func until after wait milliseconds
 * have elapsed since the last time the debounced function was invoked.
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Formats a number as Philippine Peso currency
 */
export function formatCurrency(value) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
  }).format(value);
}

/**
 * Formats a number with thousand separators
 */
export function formatNumber(value) {
  return new Intl.NumberFormat('en-PH').format(value);
}

/**
 * Returns stock status based on quantity and minimum stock level
 */
export function getStockStatus(quantity, minStock) {
  if (quantity === 0) return { label: 'Out of Stock', type: 'danger', color: 'var(--danger)' };
  if (quantity <= minStock) return { label: 'Low Stock', type: 'warning', color: 'var(--warning)' };
  return { label: 'In Stock', type: 'success', color: 'var(--success)' };
}

/**
 * Formats a date and time string
 */
export function formatDateTime(dateString) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
