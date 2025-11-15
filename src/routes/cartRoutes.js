const express = require('express');
const router = express.Router();
const CartController = require('../controllers/CartController');
const { authenticateToken } = require('../middleware/authMiddleware');

/**
 * Routes du panier
 */

// Ajouter au panier
router.post('/add', authenticateToken, CartController.add);

// Obtenir le panier
router.get('/', authenticateToken, CartController.get);

// Mettre à jour la quantité
router.put('/update', authenticateToken, CartController.updateQuantity);

// Supprimer du panier
router.delete('/:cartId', authenticateToken, CartController.remove);

// Vider le panier
router.post('/clear', authenticateToken, CartController.clear);

module.exports = router;
