const pool = require('../../config/database');

class Service {
  /**
   * Créer un nouveau service
   */
  static async create(serviceData) {
    const conn = await pool.getConnection();
    try {
      const query = `
        INSERT INTO services (name, description, icon, price, is_active, created_at)
        VALUES (?, ?, ?, ?, ?, NOW())
      `;
      const [result] = await conn.execute(query, [
        serviceData.name,
        serviceData.description,
        serviceData.icon || null,
        serviceData.price || null,
        serviceData.is_active !== false,
      ]);
      return result;
    } finally {
      conn.release();
    }
  }

  /**
   * Trouver un service par ID
   */
  static async findById(id) {
    const conn = await pool.getConnection();
    try {
      const query = 'SELECT * FROM services WHERE id = ? LIMIT 1';
      const [rows] = await conn.execute(query, [id]);
      return rows[0] || null;
    } finally {
      conn.release();
    }
  }

  /**
   * Récupérer tous les services
   */
  static async findAll(page = 1, limit = 10) {
    const conn = await pool.getConnection();
    try {
      const offset = (page - 1) * limit;
      const query = 'SELECT * FROM services WHERE is_active = 1 ORDER BY created_at DESC LIMIT ? OFFSET ?';
      const [rows] = await conn.execute(query, [limit, offset]);
      const [countResult] = await conn.execute('SELECT COUNT(*) as total FROM services WHERE is_active = 1');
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
   * Mettre à jour un service
   */
  static async update(id, serviceData) {
    const conn = await pool.getConnection();
    try {
      const fields = [];
      const values = [];
      
      Object.entries(serviceData).forEach(([key, value]) => {
        if (value !== undefined) {
          fields.push(`${key} = ?`);
          values.push(value);
        }
      });
      
      values.push(id);
      const query = `UPDATE services SET ${fields.join(', ')} WHERE id = ?`;
      const [result] = await conn.execute(query, values);
      return result;
    } finally {
      conn.release();
    }
  }

  /**
   * Supprimer un service
   */
  static async delete(id) {
    const conn = await pool.getConnection();
    try {
      const query = 'DELETE FROM services WHERE id = ?';
      const [result] = await conn.execute(query, [id]);
      return result;
    } finally {
      conn.release();
    }
  }
}

module.exports = Service;
