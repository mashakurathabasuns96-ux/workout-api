require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());

app.use((req, res, next) => {
    const apiKey = req.header('x-api-key');
    if (apiKey && apiKey === process.env.API_KEYS) {
        next();
    } else {
        res.status(401).json({ message: 'API is missing' });
    }
});
const workoutRoutes = require('./routes/workouts');
app.use('/workouts', workoutRoutes);

const PORT = process.env.PORT || 3000;  
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});