const express = require('express');
const router = express.Router();

// Sample in-memory workouts data
let workouts = [
    { id: 1, name: 'Push Ups', duration: 30 },
    { id: 2, name: 'Running', duration: 20 },
    { id: 3, name: 'Cycling', duration: 45 },

];

// Get all workouts
router.get('/', (req, res) => {
    res.json(workouts);
});

// Get a specific workout by ID
router.get('/:id', (req, res) => {
    const workout = workouts.find(w => w.id === parseInt(req.params.id));
    if (workout) {
        res.json(workout);
    } else {
        res.status(404).json({ message: 'Workout not found' });
    }

});

// Create a new workout
router.post('/', (req, res) => {
    const newWorkout = {
        id: workouts.length + 1,
        name: req.body.name,
        duration: req.body.duration,
    };
    workouts.push(newWorkout);
    res.status(201).json(newWorkout);
}
);

// Update an existing workout
router.put('/:id', (req, res) => {
    const workout = workouts.find(w => w.id === parseInt(req.params.id));
    if (workout) {
        workout.name = req.body.name || workout.name;
        workout.duration = req.body.duration || workout.duration;
        res.json(workout);
    } else {
        res.status(404).json({ message: 'Workout not found' });
    }
});
// Delete a workout
router.delete('/:id', (req, res) => {
    const workoutIndex = workouts.findIndex(w => w.id === parseInt(req.params.id));
    if (workoutIndex !== -1) {
        workouts.splice(workoutIndex, 1);
        res.status(204).end();
    } else {
        res.status(404).json({ message: 'Workout not found' });
    }
});

module.exports = router;