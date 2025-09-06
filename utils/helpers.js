const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

const formatDate = (date) => {
  return new Date(date).toISOString();
};

module.exports = {
  generateId,
  formatDate
};

