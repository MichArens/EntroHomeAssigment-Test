const sendEmail = async (to, subject, body) => {
  console.log(`Sending email to ${to}: ${subject}`);
  // TODO: Implement email sending
  return Promise.resolve();
};

const sendSMS = async (phone, message) => {
  console.log(`Sending SMS to ${phone}: ${message}`);
  // TODO: Implement SMS sending
  return Promise.resolve();
};

module.exports = { sendEmail, sendSMS };

