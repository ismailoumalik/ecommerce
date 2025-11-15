const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController');
const { authenticateToken, authorizeAdmin } = require('../middleware/authMiddleware');

/**
 * Routes des utilisateurs (admin)
 */

// Obtenir tous les utilisateurs
router.get('/', authenticateToken, authorizeAdmin, UserController.getAll);

// Obtenir un utilisateur
router.get('/:id', authenticateToken, authorizeAdmin, UserController.getById);

// Mettre à jour un utilisateur
router.put('/:id', authenticateToken, authorizeAdmin, UserController.update);

// Supprimer un utilisateur
router.delete('/:id', authenticateToken, authorizeAdmin, UserController.delete);

module.exports = router;
