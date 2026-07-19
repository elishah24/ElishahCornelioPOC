// Import the Express application from the app.js file
const app = require('./app');

// Defines the port number for the server to listen on, but defaults to 3000 if not specified
const PORT = process.env.PORT || 3000;

// Starts the server and listens on incoming request
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));