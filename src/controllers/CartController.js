const Cart = require('../models/Cart');
const Product = require('../models/Product');

async function buildCartState(userId) {
  const [items, total] = await Promise.all([
    Cart.getByUserId(userId),
    Cart.getTotal(userId),
  ]);

  return {
    items,
    total,
    count: items.length,
  };
}

class CartController {
  /**
   * Ajouter au panier
   */
  static async add(req, res) {
    try {
      const { productId, quantity } = req.body;
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      if (!productId || !quantity || quantity < 1) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid product or quantity',
        });
      }

      // Vérifier le stock
      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: 'Product not found',
        });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          status: 'error',
          message: 'Insufficient stock',
        });
      }

      // Ajouter au panier
      await Cart.add(userId, productId, quantity, product.price);
      const data = await buildCartState(userId);

      res.status(200).json({
        status: 'success',
        message: 'Product added to cart',
        data,
      });
    } catch (error) {
      console.error('Add to cart error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to add product to cart',
      });
    }
  }

  /**
   * Obtenir le panier
   */
  static async get(req, res) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const data = await buildCartState(userId);
      res.status(200).json({
        status: 'success',
        data,
      });
    } catch (error) {
      console.error('Get cart error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to get cart',
      });
    }
  }

  /**
   * Mettre à jour la quantité
   */
  static async updateQuantity(req, res) {
    try {
      const userId = req.user?.id;
      const { cartId, quantity } = req.body;

      if (!userId) {
        return res.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      if (!cartId || !quantity || quantity < 1) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid cart id or quantity',
        });
      }

      const cartItem = await Cart.findById(cartId);
      if (!cartItem || cartItem.user_id !== userId) {
        return res.status(404).json({
          status: 'error',
          message: 'Cart item not found',
        });
      }

      const product = await Product.findById(cartItem.product_id);
      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: 'Product not found',
        });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          status: 'error',
          message: 'Insufficient stock',
        });
      }

      const result = await Cart.updateQuantity(cartId, userId, quantity);

      if (!result.affectedRows) {
        return res.status(404).json({
          status: 'error',
          message: 'Cart item not found',
        });
      }

      const data = await buildCartState(userId);

      res.status(200).json({
        status: 'success',
        message: 'Cart updated',
        data,
      });
    } catch (error) {
      console.error('Update cart error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to update cart',
      });
    }
  }

  /**
   * Supprimer du panier
   */
  static async remove(req, res) {
    try {
      const userId = req.user?.id;
      const { cartId } = req.params;

      if (!userId) {
        return res.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      if (!cartId) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid cart id',
        });
      }

      const result = await Cart.removeItem(cartId, userId);

      if (!result.affectedRows) {
        return res.status(404).json({
          status: 'error',
          message: 'Cart item not found',
        });
      }

      const data = await buildCartState(userId);

      res.status(200).json({
        status: 'success',
        message: 'Product removed from cart',
        data,
      });
    } catch (error) {
      console.error('Remove from cart error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to remove product from cart',
      });
    }
  }

  /**
   * Vider le panier
   */
  static async clear(req, res) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      await Cart.clear(userId);
      const data = await buildCartState(userId);

      res.status(200).json({
        status: 'success',
        message: 'Cart cleared',
        data,
      });
    } catch (error) {
      console.error('Clear cart error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to clear cart',
      });
    }
  }
}

module.exports = CartController;
