const pool = require('../../config/database');

class Order {
  /**
   * Créer une commande
   */
  static async create(userId, data) {
    try {
      const orderNumber = 'ORD-' + Date.now();
      
      const [result] = await pool.execute(
        `INSERT INTO orders 
         (user_id, order_number, total_amount, shipping_address, shipping_city, shipping_country, shipping_zip, payment_method, notes) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          orderNumber,
          data.totalAmount,
          data.shippingAddress,
          data.shippingCity,
          data.shippingCountry,
          data.shippingZip,
          data.paymentMethod || 'pending',
          data.notes || null
        ]
      );

      return { id: result.insertId, orderNumber };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Ajouter un article à la commande
   */
  static async addItem(orderId, productId, productName, quantity, price) {
    try {
      const subtotal = quantity * price;
      const [result] = await pool.execute(
        `INSERT INTO order_items (order_id, product_id, product_name, quantity, price, subtotal) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, productId, productName, quantity, price, subtotal]
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtenir les commandes de l'utilisateur
   */
  static async getByUserId(userId) {
    try {
      const [orders] = await pool.query(
        `SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC`,
        [userId]
      );
      return orders;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtenir les détails d'une commande
   */
  static async getById(orderId) {
    try {
      const [order] = await pool.query(
        'SELECT * FROM orders WHERE id = ?',
        [orderId]
      );
      
      if (order.length === 0) return null;

      const [items] = await pool.query(
        'SELECT * FROM order_items WHERE order_id = ?',
        [orderId]
      );

      return { ...order[0], items };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Mettre à jour le statut
   */
  static async updateStatus(orderId, status) {
    try {
      const [result] = await pool.execute(
        'UPDATE orders SET status = ? WHERE id = ?',
        [status, orderId]
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Mettre à jour le statut de paiement
   */
  static async updatePaymentStatus(orderId, paymentStatus) {
    try {
      const [result] = await pool.execute(
        'UPDATE orders SET payment_status = ? WHERE id = ?',
        [paymentStatus, orderId]
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtenir toutes les commandes (admin)
   */
  static async findAll(page = 1, limit = 20) {
    try {
      const offset = (page - 1) * limit;

      const [orders] = await pool.query(
        'SELECT * FROM orders ORDER BY created_at DESC LIMIT ? OFFSET ?',
        [limit, offset]
      );

      const [countResult] = await pool.query('SELECT COUNT(*) as total FROM orders');

      return {
        data: orders,
        total: countResult[0].total,
        page,
        limit,
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Order;
