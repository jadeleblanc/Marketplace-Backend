const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/AuthRoute');
const listingRoutes = require('./routes/ListingRoute');
const messageRoutes = require('./routes/MessageRoute');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
    origin: ['https://marketplace-frontend-8zlt.onrender.com', 'http://localhost:4200'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/messages', messageRoutes);


module.exports = app;
