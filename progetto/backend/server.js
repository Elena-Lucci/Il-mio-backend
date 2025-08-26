// server.js

// Import the core HTTP module
import { createServer } from 'http';

// Create the HTTP server
const server = createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Custom Message</title>
        </head>
        <body>
            <h1>Hello from your custom Node.js server!</h1>
            <p>This response is served with HTML.</p>
        </body>
        </html>
    `);
});

// Make the server listen on port 3000
server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
