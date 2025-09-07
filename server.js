const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Cloud Storage API');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

