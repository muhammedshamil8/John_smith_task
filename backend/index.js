const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
const eventsRouter = require('./routes/events');

let events = [];
let registrations = [];

// need to connect database monogodb and replace in-memory storage with database operations for production use

app.use('/api/events', eventsRouter);   

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});