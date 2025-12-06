import { format, formatDistanceToNow, isPast, parseISO } from 'date-fns';

/**
 * Format date for display
 */
export const formatDate = (date) => {
  if (!date) return 'No due date';
  try {
    const parsedDate = typeof date === 'string' ? parseISO(date) : date;
    return format(parsedDate, 'MMM dd, yyyy h:mm a');
  } catch (error) {
    return 'Invalid date';
  }
};

/**
 * Format date as relative time
 */
export const formatRelativeDate = (date) => {
  if (!date) return 'No due date';
  try {
    const parsedDate = typeof date === 'string' ? parseISO(date) : date;
    return formatDistanceToNow(parsedDate, { addSuffix: true });
  } catch (error) {
    return 'Invalid date';
  }
};

/**
 * Check if date is overdue
 */
export const isOverdue = (date) => {
  if (!date) return false;
  try {
    const parsedDate = typeof date === 'string' ? parseISO(date) : date;
    return isPast(parsedDate);
  } catch (error) {
    return false;
  }
};

/**
 * Get priority color class
 */
export const getPriorityColor = (priority) => {
  const colors = {
    Low: 'bg-gray-100 text-gray-800',
    Medium: 'bg-blue-100 text-blue-800',
    High: 'bg-orange-100 text-orange-800',
    Urgent: 'bg-red-100 text-red-800',
  };
  return colors[priority] || colors.Medium;
};

/**
 * Get priority badge variant
 */
export const getPriorityBadge = (priority) => {
  const badges = {
    Low: 'badge bg-gray-100 text-gray-700',
    Medium: 'badge bg-blue-100 text-blue-700',
    High: 'badge bg-orange-100 text-orange-700',
    Urgent: 'badge bg-red-100 text-red-700',
  };
  return badges[priority] || badges.Medium;
};

/**
 * Get status color
 */
export const getStatusColor = (status) => {
  const colors = {
    'To Do': 'border-gray-300 bg-gray-50',
    'In Progress': 'border-blue-300 bg-blue-50',
    Done: 'border-green-300 bg-green-50',
  };
  return colors[status] || colors['To Do'];
};

/**
 * Truncate text
 */
export const truncate = (text, length = 100) => {
  if (!text) return '';
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};
