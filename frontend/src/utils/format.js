export const formatDate = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const formatCurrency = (amount) => `₹${amount?.toLocaleString('en-IN') || 0}`;

export const statusLabel = (status) =>
  status?.replace(/_/g, ' ') || 'unknown';
