const Order = require('../models/Order');
const Cart = require('../models/Cart');

class OrderController {
  /**
   * Créer une commande
   */
  static async create(req, res) {
    try {
      const userId = req.user?.id;
      const { shippingAddress, shippingCity, shippingCountry, shippingZip, paymentMethod, notes } = req.body;

      if (!userId) {
        return res.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      if (!shippingAddress || !shippingCity || !shippingCountry || !shippingZip) {
        return res.status(400).json({
          status: 'error',
          message: 'Missing required shipping information',
        });
      }

      // Obtenir les articles du panier
      const cartItems = await Cart.getByUserId(userId);
      if (cartItems.length === 0) {
        return res.status(400).json({
          status: 'error',
          message: 'Cart is empty',
        });
      }

      // Calculer le total
      let totalAmount = 0;
      for (let item of cartItems) {
        totalAmount += item.price * item.quantity;
      }

      // Créer la commande
      const orderData = {
        totalAmount,
        shippingAddress,
        shippingCity,
        shippingCountry,
        shippingZip,
        paymentMethod,
        notes,
      };

      const order = await Order.create(userId, orderData);

      // Ajouter les articles à la commande
      for (let item of cartItems) {
        await Order.addItem(order.id, item.product_id, item.name, item.quantity, item.price);
      }

      // Vider le panier
      await Cart.clear(userId);

      res.status(201).json({
        status: 'success',
        message: 'Order created successfully',
        data: {
          orderId: order.id,
          orderNumber: order.orderNumber,
          totalAmount,
        },
      });
    } catch (error) {
      console.error('Create order error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to create order',
      });
    }
  }

  /**
   * Obtenir les commandes de l'utilisateur
   */
  static async getUserOrders(req, res) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const orders = await Order.getByUserId(userId);

      res.status(200).json({
        status: 'success',
        data: orders,
      });
    } catch (error) {
      console.error('Get user orders error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to get orders',
      });
    }
  }

  /**
   * Obtenir les détails d'une commande
   */
  static async getOrderDetail(req, res) {
    try {
      const { orderId } = req.params;
      const userId = req.user?.id;

      const order = await Order.getById(orderId);
      if (!order) {
        return res.status(404).json({
          status: 'error',
          message: 'Order not found',
        });
      }

      // Vérifier que c'est l'ordre de l'utilisateur ou admin
      if (order.user_id !== userId && req.user?.role !== 'admin') {
        return res.status(403).json({
          status: 'error',
          message: 'Access denied',
        });
      }

      res.status(200).json({
        status: 'success',
        data: order,
      });
    } catch (error) {
      console.error('Get order detail error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to get order details',
      });
    }
  }

  /**
   * Obtenir toutes les commandes (admin)
   */
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 20;

      const result = await Order.findAll(page, limit);

      res.status(200).json({
        status: 'success',
        data: result.data,
        pagination: {
          page,
          limit,
          total: result.total,
        },
      });
    } catch (error) {
      console.error('Get all orders error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to get orders',
      });
    }
  }

  /**
   * Mettre à jour le statut
   */
  static async updateStatus(req, res) {
    try {
      const { orderId } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({
          status: 'error',
          message: 'Status is required',
        });
      }

      await Order.updateStatus(orderId, status);

      res.status(200).json({
        status: 'success',
        message: 'Order status updated',
      });
    } catch (error) {
      console.error('Update order status error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to update order status',
      });
    }
  }
}

module.exports = OrderController;
