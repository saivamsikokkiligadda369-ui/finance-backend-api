require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
app.use(express.json());
app.use(helmet());
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/records', require('./routes/recordRoutes'));

app.use(require('./middleware/errorHandler'));

app.listen(process.env.PORT, () => console.log('Server running'));
