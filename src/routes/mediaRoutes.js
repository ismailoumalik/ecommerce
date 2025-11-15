const express = require('express');
const router = express.Router();
const MediaController = require('../controllers/MediaController');
const { authenticateToken, authorizeAdmin } = require('../middleware/authMiddleware');

/**
 * Routes des médias
 */

// Upload une image
router.post('/upload', authenticateToken, authorizeAdmin, MediaController.upload);

// Supprimer une image
router.delete('/delete', authenticateToken, authorizeAdmin, MediaController.delete);

module.exports = router;
