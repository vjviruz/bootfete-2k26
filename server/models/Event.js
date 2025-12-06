const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    originalName: {
        type: String,
        required: true
    },
    themeName: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    backgroundImage: {
        type: String,
        default: null
    },
    order: {
        type: Number,
        default: 0
    },
    isVisible: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);
