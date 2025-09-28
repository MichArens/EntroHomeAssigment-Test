const Payment = require('../models/Payment');

describe('Payment Model', () => {
  test('should create a payment', () => {
    const payment = new Payment(1, 101, 50.00, 'USD', 'pending');
    expect(payment.amount).toBe(50.00);
    expect(payment.currency).toBe('USD');
  });

  test('should check if payment is completed', () => {
    const payment = new Payment(1, 101, 50.00, 'USD', 'completed');
    expect(payment.isCompleted()).toBe(true);
  });

  test('should cancel payment', () => {
    const payment = new Payment(1, 101, 50.00, 'USD', 'pending');
    payment.cancel();
    expect(payment.status).toBe('cancelled');
  });
});

