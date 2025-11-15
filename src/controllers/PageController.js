const Product = require('../models/Product');
const Service = require('../models/Service');

class PageController {
  /**
   * Page d'accueil
   */
  static async home(req, res) {
    try {
      const featuredProducts = await Product.findAll(1, 6);
      const services = await Service.findAll(1, 6);

      res.render('index.html', {
        title: 'Home - AMAN PURE',
        products: featuredProducts.data,
        services: services.data,
      });
    } catch (error) {
      console.error('Home page error:', error);
      res.render('index.html', {
        title: 'Home - AMAN PURE',
        products: [],
        services: [],
      });
    }
  }

  /**
   * Page À propos
   */
  static async about(req, res) {
    res.render('about.html', {
      title: 'About Us - AMAN PURE',
    });
  }

  /**
   * Page Services
   */
  static async services(req, res) {
    try {
      const result = await Service.findAll(1, 20);
      res.render('services.html', {
        title: 'Our Services - AMAN PURE',
        services: result.data,
      });
    } catch (error) {
      console.error('Services page error:', error);
      res.render('services.html', {
        title: 'Our Services - AMAN PURE',
        services: [],
      });
    }
  }

  /**
   * Page Produits
   */
  static async products(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const category = req.query.category;
      const search = req.query.search;

      const result = await Product.findAll(page, 12, { category, search });

      res.render('products.html', {
        title: 'Products - AMAN PURE',
        products: result.data,
        pagination: {
          page,
          limit: 12,
          total: result.total,
        },
      });
    } catch (error) {
      console.error('Products page error:', error);
      res.render('products.html', {
        title: 'Products - AMAN PURE',
        products: [],
        pagination: { page: 1, limit: 12, total: 0 },
      });
    }
  }

  /**
   * Page Contact
   */
  static async contact(req, res) {
    res.render('contact.html', {
      title: 'Contact Us - AMAN PURE',
    });
  }

  /**
   * Page Dashboard Admin
   */
  static async dashboard(req, res) {
    res.render('admin/dashboard.html', {
      title: 'Admin Dashboard - AMAN PURE',
    });
  }

  /**
   * Page Login
   */
  static async login(req, res) {
    res.render('login.html', {
      title: 'Admin Login - AMAN PURE',
    });
  }

  /**
   * Page Panier
   */
  static async cart(req, res) {
    res.render('cart.html', {
      title: 'Shopping Cart - AMAN PURE',
    });
  }

  /**
   * Page Checkout
   */
  static async checkout(req, res) {
    res.render('checkout.html', {
      title: 'Checkout - AMAN PURE',
    });
  }

  /**
   * Page Mes commandes
   */
  static async myOrders(req, res) {
    res.render('my-orders.html', {
      title: 'My Orders - AMAN PURE',
    });
  }
}

module.exports = PageController;
