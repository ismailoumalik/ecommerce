const express = require('express');
const router = express.Router();
const ServiceController = require('../controllers/ServiceController');
const { authenticateToken, authorizeAdmin } = require('../middleware/authMiddleware');

/**
 * Routes des services
 */

// Obtenir tous les services (public)
router.get('/', ServiceController.getAll);

// Obtenir un service (public)
router.get('/:id', ServiceController.getById);

// Créer un service (admin)
router.post('/', authenticateToken, authorizeAdmin, ServiceController.create);

// Mettre à jour un service (admin)
router.put('/:id', authenticateToken, authorizeAdmin, ServiceController.update);

// Supprimer un service (admin)
router.delete('/:id', authenticateToken, authorizeAdmin, ServiceController.delete);

module.exports = router;
