const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
const { authenticateToken } = require('../middleware/authMiddleware');

/**
 * Routes d'authentification
 */

// Inscription
router.post('/register', AuthController.register);

// Connexion
router.post('/login', AuthController.login);

// Obtenir le profil (protégé)
router.get('/profile', authenticateToken, AuthController.getProfile);

module.exports = router;
