const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateUsername = (username) => {
  return username && username.length >= 3 && username.length <= 20;
};

const validateUserInput = (userData) => {
  const errors = [];
  
  if (!validateUsername(userData.username)) {
    errors.push('Invalid username');
  }
  
  if (!validateEmail(userData.email)) {
    errors.push('Invalid email');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = { validateEmail, validateUsername, validateUserInput };

