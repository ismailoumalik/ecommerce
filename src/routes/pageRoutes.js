const express = require('express');
const router = express.Router();
const PageController = require('../controllers/PageController');
const { authenticateToken, authorizeAdmin } = require('../middleware/authMiddleware');

/**
 * Routes des pages frontend
 */

// Page d'accueil
router.get('/', PageController.home);

// Page À propos
router.get('/about', PageController.about);

// Page Services
router.get('/services', PageController.services);

// Page Produits
router.get('/products', PageController.products);

// Page Contact
router.get('/contact', PageController.contact);

// Page Panier
router.get('/cart', PageController.cart);

// Page Checkout
router.get('/checkout', PageController.checkout);

// Page Mes commandes
router.get('/my-orders', PageController.myOrders);

// Dashboard Admin (protection côté client avec admin.js)
router.get('/admin', PageController.dashboard);

// Login Page
router.get('/login', PageController.login);

module.exports = router;
