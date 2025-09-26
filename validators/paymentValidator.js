const validateAmount = (amount) => {
  return typeof amount === 'number' && amount > 0;
};

const validateCurrency = (currency) => {
  const supportedCurrencies = ['USD', 'EUR', 'GBP', 'JPY'];
  return supportedCurrencies.includes(currency);
};

const validatePayment = (paymentData) => {
  const errors = [];
  
  if (!validateAmount(paymentData.amount)) {
    errors.push('Invalid payment amount');
  }
  
  if (!validateCurrency(paymentData.currency)) {
    errors.push('Unsupported currency');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = { validateAmount, validateCurrency, validatePayment };

