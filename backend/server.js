// 1. Import dependencies
const express = require('express');
const cors = require('cors');

// 2. Create the Express app
const app = express();
const PORT = 5000; // We will run the backend on port 5000

// 3. Set up middleware
app.use(cors()); // Allows cross-origin requests (from React)
app.use(express.json()); // Allows app to accept JSON data

// 4. Create our "mock" content (instead of a database)
const mockContent = [
  {
    id: 1,
    title: 'Welcome to the E-Portal',
    body: 'This is the first piece of content, loaded from your new backend!',
  },
  {
    id: 2,
    title: 'About This Project',
    body: 'This project uses React for the front-end and Node.js/Express for the back-end.',
  },
  {
    id: 3,
    title: 'How to Fetch Data',
    body: 'Use the useEffect and useState hooks in React to call the API.',
  },
];

// 5. Define our API endpoint
// This creates a GET route at http://localhost:5000/api/content
app.get('/api/content', (req, res) => {
  console.log('Request received for /api/content');
  // Send the mock content back as JSON
  res.json(mockContent);
});

// 6. Start the server
app.listen(PORT, () => {
  console.log(`✅ Backend server is running on http://localhost:${PORT}`);
});