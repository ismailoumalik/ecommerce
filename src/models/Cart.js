const pool = require('../../config/database');

class Cart {
  /**
   * Récupérer un article du panier
   */
  static async findById(cartId) {
    try {
      const [items] = await pool.execute(
        'SELECT * FROM cart WHERE id = ?',
        [cartId]
      );
      return items[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Ajouter un produit au panier
   */
  static async add(userId, productId, quantity, price) {
    try {
      const [existing] = await pool.execute(
        'SELECT id, quantity FROM cart WHERE user_id = ? AND product_id = ?',
        [userId, productId]
      );

      if (existing.length > 0) {
        // Mettre à jour la quantité
        const newQty = existing[0].quantity + quantity;
        await pool.execute(
          'UPDATE cart SET quantity = ? WHERE id = ?',
          [newQty, existing[0].id]
        );
        return { id: existing[0].id, quantity: newQty };
      } else {
        // Ajouter un nouvel élément
        const [result] = await pool.execute(
          'INSERT INTO cart (user_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
          [userId, productId, quantity, price]
        );
        return { id: result.insertId, quantity };
      }
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtenir le panier de l'utilisateur
   */
  static async getByUserId(userId) {
    try {
      const [items] = await pool.query(
        `SELECT c.*, p.name, p.image, p.stock 
         FROM cart c 
         JOIN products p ON c.product_id = p.id 
         WHERE c.user_id = ? 
         ORDER BY c.created_at DESC`,
        [userId]
      );
      return items;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Mettre à jour la quantité
   */
  static async updateQuantity(cartId, userId, quantity) {
    try {
      const [result] = await pool.execute(
        'UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?',
        [quantity, cartId, userId]
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Supprimer un article du panier
   */
  static async removeItem(cartId, userId) {
    try {
      const [result] = await pool.execute(
        'DELETE FROM cart WHERE id = ? AND user_id = ?',
        [cartId, userId]
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Vider le panier
   */
  static async clear(userId) {
    try {
      const [result] = await pool.execute(
        'DELETE FROM cart WHERE user_id = ?',
        [userId]
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtenir le total du panier
   */
  static async getTotal(userId) {
    try {
      const [result] = await pool.query(
        'SELECT SUM(price * quantity) as total FROM cart WHERE user_id = ?',
        [userId]
      );
      return result[0].total || 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Cart;
