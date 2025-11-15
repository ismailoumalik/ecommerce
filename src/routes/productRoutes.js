const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/ProductController');
const { authenticateToken, authorizeAdmin } = require('../middleware/authMiddleware');

/**
 * Routes des produits
 */

// Obtenir tous les produits (public)
router.get('/', ProductController.getAll);

// Obtenir un produit (public)
router.get('/:id', ProductController.getById);

// Créer un produit (admin)
router.post('/', authenticateToken, authorizeAdmin, ProductController.create);

// Mettre à jour un produit (admin)
router.put('/:id', authenticateToken, authorizeAdmin, ProductController.update);

// Supprimer un produit (admin)
router.delete('/:id', authenticateToken, authorizeAdmin, ProductController.delete);

module.exports = router;
