const { processPayment, refundPayment } = require('../services/paymentService');
const { validatePayment } = require('../validators/paymentValidator');

const createPayment = async (req, res) => {
  try {
    const { userId, amount, currency } = req.body;
    
    const validation = validatePayment({ amount, currency });
    if (!validation.isValid) {
      return res.status(400).json({ errors: validation.errors });
    }
    
    const result = await processPayment(userId, amount, currency);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const refund = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const result = await refundPayment(transactionId);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createPayment, refund };

