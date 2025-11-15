const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/OrderController');
const { authenticateToken, authorizeAdmin } = require('../middleware/authMiddleware');

/**
 * Routes des commandes
 */

// Créer une commande
router.post('/', authenticateToken, OrderController.create);

// Obtenir les commandes de l'utilisateur
router.get('/my-orders', authenticateToken, OrderController.getUserOrders);

// Obtenir les détails d'une commande
router.get('/:orderId', authenticateToken, OrderController.getOrderDetail);

// Admin routes
// Obtenir toutes les commandes
router.get('/admin/all', authenticateToken, authorizeAdmin, OrderController.getAll);

// Mettre à jour le statut
router.put('/:orderId/status', authenticateToken, authorizeAdmin, OrderController.updateStatus);

module.exports = router;
