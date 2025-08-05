const express = require('express');
const app = express();

const authRoutes = require('./modules/auth-module');
const paymentRoutes = require('./modules/payment-module');

app.use('/auth', authRoutes);
app.use('/payment', paymentRoutes);

app.listen(3000, () => console.log('Server running on http://localhost:3000'));