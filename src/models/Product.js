const pool = require('../../config/database');

class Product {
  /**
   * Créer un nouveau produit
   */
  static async create(productData) {
    const conn = await pool.getConnection();
    try {
      const query = `
        INSERT INTO products (name, description, category, price, stock, image, is_active, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
      `;
      const [result] = await conn.execute(query, [
        productData.name,
        productData.description,
        productData.category || 'general',
        productData.price,
        productData.stock || 0,
        productData.image || null,
        productData.is_active !== false,
      ]);
      return result;
    } finally {
      conn.release();
    }
  }

  /**
   * Trouver un produit par ID
   */
  static async findById(id) {
    const conn = await pool.getConnection();
    try {
      const query = 'SELECT * FROM products WHERE id = ? LIMIT 1';
      const [rows] = await conn.execute(query, [id]);
      return rows[0] || null;
    } finally {
      conn.release();
    }
  }

  /**
   * Récupérer tous les produits
   */
  static async findAll(page = 1, limit = 10, filters = {}) {
    const conn = await pool.getConnection();
    try {
      let query = 'SELECT * FROM products WHERE is_active = 1';
      const params = [];

      if (filters.category) {
        query += ' AND category = ?';
        params.push(filters.category);
      }

      if (filters.search) {
        query += ' AND (name LIKE ? OR description LIKE ?)';
        const searchTerm = `%${filters.search}%`;
        params.push(searchTerm, searchTerm);
      }

      query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
      const offset = (page - 1) * limit;
      params.push(limit, offset);

      const [rows] = await conn.execute(query, params);
      
      let countQuery = 'SELECT COUNT(*) as total FROM products WHERE is_active = 1';
      const countParams = [];
      if (filters.category) {
        countQuery += ' AND category = ?';
        countParams.push(filters.category);
      }
      if (filters.search) {
        countQuery += ' AND (name LIKE ? OR description LIKE ?)';
        const searchTerm = `%${filters.search}%`;
        countParams.push(searchTerm, searchTerm);
      }

      const [countResult] = await conn.execute(countQuery, countParams);
      
      return {
        data: rows,
        total: countResult[0].total,
        page,
        limit,
      };
    } finally {
      conn.release();
    }
  }

  /**
   * Mettre à jour un produit
   */
  static async update(id, productData) {
    const conn = await pool.getConnection();
    try {
      const fields = [];
      const values = [];
      
      Object.entries(productData).forEach(([key, value]) => {
        if (value !== undefined) {
          fields.push(`${key} = ?`);
          values.push(value);
        }
      });
      
      values.push(id);
      const query = `UPDATE products SET ${fields.join(', ')} WHERE id = ?`;
      const [result] = await conn.execute(query, values);
      return result;
    } finally {
      conn.release();
    }
  }

  /**
   * Supprimer un produit
   */
  static async delete(id) {
    const conn = await pool.getConnection();
    try {
      const query = 'DELETE FROM products WHERE id = ?';
      const [result] = await conn.execute(query, [id]);
      return result;
    } finally {
      conn.release();
    }
  }
}

module.exports = Product;
