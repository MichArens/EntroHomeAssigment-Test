const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const userRoutes = require('./routes/users');
const fileRoutes = require('./routes/files');
const paymentRoutes = require('./routes/payments');
const searchRoutes = require('./routes/search');
const backupRoutes = require('./routes/backups');
const errorHandler = require('./middleware/errorHandler');
const requestLogger = require('./middleware/logging');
const metricsMiddleware = require('./middleware/metrics');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());
app.use(requestLogger);
app.use(metricsMiddleware);

// Routes
app.get('/', (req, res) => {
  res.send('Cloud Storage API');
});

app.use('/users', userRoutes);
app.use('/files', fileRoutes);
app.use('/payments', paymentRoutes);
app.use('/search', searchRoutes);
app.use('/backups', backupRoutes);

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

