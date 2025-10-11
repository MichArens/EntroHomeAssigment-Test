const isString = (value) => {
  return typeof value === 'string';
};

const isNumber = (value) => {
  return typeof value === 'number' && !isNaN(value);
};

const isEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const isEmpty = (value) => {
  return value === null || value === undefined || value === '';
};

const isValidId = (id) => {
  return isNumber(id) && id > 0;
};

module.exports = {
  isString,
  isNumber,
  isEmail,
  isEmpty,
  isValidId
};

