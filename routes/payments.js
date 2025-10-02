const express = require('express');
const router = express.Router();
const { createPayment, refund } = require('../controllers/paymentController');
const { authenticateUser } = require('../middleware/auth');

router.post('/', authenticateUser, createPayment);

router.post('/:transactionId/refund', authenticateUser, refund);

module.exports = router;

