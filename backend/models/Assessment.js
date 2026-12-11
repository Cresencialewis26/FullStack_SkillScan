
const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    career: {
        type: String,
        required: true
    },

    score: {
        type: Number,
        required: true
    },

    total: {
        type: Number,
        required: true
    },

    percentage: {
        type: Number,
        required: true
    },

    categoryScores: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },

    difficultyScores: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },

    strengths: {
        type: [String],
        default: []
    },

    developing: {
        type: [String],
        default: []
    },

    needsPractice: {
        type: [String],
        default: []
    },

    completedAt: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

module.exports = mongoose.model('Assessment', assessmentSchema);
