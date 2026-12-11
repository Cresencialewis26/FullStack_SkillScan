
const express = require('express');
const Assessment = require('../models/Assessment');

const router = express.Router();

// Save assessment result
router.post('/save', async (req, res) => {
    try {
        const {
            studentId,
            career,
            score,
            total,
            percentage,
            categoryScores,
            difficultyScores,
            strengths,
            developing,
            needsPractice
        } = req.body;

        if (!studentId || !career || score === undefined || !total) {
            return res.status(400).json({
                message: 'Required assessment details are missing'
            });
        }

        const assessment = new Assessment({
            studentId,
            career,
            score,
            total,
            percentage,
            categoryScores,
            difficultyScores,
            strengths,
            developing,
            needsPractice
        });

        await assessment.save();

        res.status(201).json({
            message: 'Assessment result saved successfully!',
            assessment
        });

    } catch (error) {
        console.error('Assessment save error:', error);

        res.status(500).json({
            message: 'Unable to save assessment result',
            error: error.message
        });
    }
});

// Get student's assessment history
router.get('/history/:studentId', async (req, res) => {
    try {
        const assessments = await Assessment.find({
            studentId: req.params.studentId
        }).sort({ completedAt: -1 });

        res.status(200).json(assessments);

    } catch (error) {
        res.status(500).json({
            message: 'Unable to fetch assessment history',
            error: error.message
        });
    }
});

module.exports = router;
