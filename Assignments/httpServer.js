// Import HTTP module
const http = require('http');

// Create HTTP Server
const server = http.createServer((req, res) => {

    // Set Status Code
    res.statusCode = 200;

    // Set Response Headers
    res.setHeader('Content-Type', 'text/plain');

    // Send Response
    res.end('Hello World');

});

// Define Port Number
const PORT = 3000;

// Start Server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});