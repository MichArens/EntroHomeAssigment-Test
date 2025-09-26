class Payment {
  constructor(id, userId, amount, currency, status) {
    this.id = id;
    this.userId = userId;
    this.amount = amount;
    this.currency = currency;
    this.status = status;
    this.createdAt = new Date();
  }

  isCompleted() {
    return this.status === 'completed';
  }

  cancel() {
    this.status = 'cancelled';
  }
}

module.exports = Payment;

