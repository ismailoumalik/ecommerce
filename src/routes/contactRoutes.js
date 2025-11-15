const express = require('express');
const router = express.Router();
const ContactController = require('../controllers/ContactController');
const { authenticateToken, authorizeAdmin } = require('../middleware/authMiddleware');

/**
 * Routes des contacts
 */

// Créer un message (public)
router.post('/', ContactController.create);

// Obtenir tous les messages (admin)
router.get('/', authenticateToken, authorizeAdmin, ContactController.getAll);

// Marquer comme lu (admin)
router.put('/:id/read', authenticateToken, authorizeAdmin, ContactController.markAsRead);

// Supprimer un message (admin)
router.delete('/:id', authenticateToken, authorizeAdmin, ContactController.delete);

module.exports = router;
