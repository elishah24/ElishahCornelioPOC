// Import the express modules
const express = require('express');

// Creates the express application
const app = express();

// Imports the singleton foodStore
const foodStore = require('./foodStore');

// To allow Express to parse JSON request bodies
app.use(express.json());

// To serve static files from the 'public' directory
app.use(express.static('public'));

// GET endpoint to retrieve all food items
app.get('/foods', (req, res) => {
    console.log('GET /foods request received');
    const foods = foodStore.getAll();
    console.log('Retrieved food items: ', foods);
    res.status(200).json(foods);
});

// 404 handling
app.use((req, res) => {
    console.log(`404 - Route Not Found: ${req.method} ${req.originalUrl}`);
    res.status(404).json({ error: 'Route Not Found' });
});

// Exports the app for use in server.js and automated testing
module.exports = app;