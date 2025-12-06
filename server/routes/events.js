const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const multer = require('multer');

// Configure multer for memory storage (base64 conversion)
const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'), false);
        }
    }
});

// Default events data
const defaultEvents = [
    { originalName: 'AdZap', themeName: 'AdXpress', description: 'Unleash your creativity and craft compelling advertisements that capture attention. Merge quantum-speed thinking with marketing brilliance.', order: 1 },
    { originalName: 'Debugging', themeName: 'ErrorFlux', description: 'Navigate through the quantum realm of code to hunt and eliminate bugs. Your debugging skills will be pushed to the superposition!', order: 2 },
    { originalName: 'Connections', themeName: 'EntangleX', description: 'Experience the thrill of quantum entanglement as you connect dots, ideas, and concepts in ways never imagined before.', order: 3 },
    { originalName: 'Web Design', themeName: 'Q-Web', description: 'Design futuristic quantum-inspired user interfaces that push the boundaries of web aesthetics and user experience.', order: 4 },
    { originalName: 'Paper Presentation', themeName: 'Quanta Talks', description: 'Present your groundbreaking ideas and research. Let your voice resonate across the quantum spectrum of knowledge.', order: 5 },
    { originalName: 'Quiz', themeName: 'WaveX', description: 'Ride the probability wave of knowledge! Test your understanding across multiple domains in this quantum quiz challenge.', order: 6 },
    { originalName: 'Meme Creation', themeName: 'Quanta Paradox', description: 'Where humor meets quantum mechanics. Create memes that exist in superposition - simultaneously hilarious and thought-provoking!', order: 7 },
    { originalName: 'IT Manager', themeName: 'Heisenberg', description: 'Apply the uncertainty principle to management! Navigate complex scenarios where precision meets probability.', order: 8 }
];

// Initialize events in database if empty
const initializeEvents = async () => {
    try {
        const count = await Event.countDocuments();
        if (count === 0) {
            await Event.insertMany(defaultEvents);
            console.log('📦 Default events initialized');
        }
    } catch (error) {
        console.log('⚠️ Could not initialize events:', error.message);
    }
};

// Initialize on module load
initializeEvents();

// GET all events
router.get('/', async (req, res) => {
    try {
        const events = await Event.find({ isVisible: true }).sort('order');
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET single event
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE event
router.put('/:id', async (req, res) => {
    try {
        const { themeName, originalName, description, backgroundImage, isVisible } = req.body;

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            { themeName, originalName, description, backgroundImage, isVisible },
            { new: true }
        );

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPLOAD background image
router.post('/:id/background', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No image file provided' });
        }

        // Convert to base64
        const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            { backgroundImage: base64 },
            { new: true }
        );

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        res.json({ backgroundImage: event.backgroundImage });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE background image
router.delete('/:id/background', async (req, res) => {
    try {
        const event = await Event.findByIdAndUpdate(
            req.params.id,
            { backgroundImage: null },
            { new: true }
        );

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        res.json({ message: 'Background image removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
