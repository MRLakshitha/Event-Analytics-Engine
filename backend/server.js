require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const appRoutes = require('./routes/appRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);      // register/login
app.use('/api/auth', appRoutes);       // app registration (protected)
app.use('/api/analytics', analyticsRoutes); // collect + analytics

app.get('/', (req, res) => res.json({ status: 'ok', name: 'Unified Event Analytics Engine' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
