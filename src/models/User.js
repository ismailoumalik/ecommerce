const pool = require('../../config/database');

class User {
  /**
   * Créer un nouvel utilisateur
   */
  static async create(userData) {
    const conn = await pool.getConnection();
    try {
      const query = `
        INSERT INTO users (firstname, lastname, email, password, phone, role, is_active, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
      `;
      const [result] = await conn.execute(query, [
        userData.firstname,
        userData.lastname,
        userData.email,
        userData.password,
        userData.phone || null,
        userData.role || 'user',
        userData.is_active || true,
      ]);
      return result;
    } finally {
      conn.release();
    }
  }

  /**
   * Trouver un utilisateur par email
   */
  static async findByEmail(email) {
    const conn = await pool.getConnection();
    try {
      const query = 'SELECT * FROM users WHERE email = ? LIMIT 1';
      const [rows] = await conn.execute(query, [email]);
      return rows[0] || null;
    } finally {
      conn.release();
    }
  }

  /**
   * Trouver un utilisateur par ID
   */
  static async findById(id) {
    const conn = await pool.getConnection();
    try {
      const query = 'SELECT id, firstname, lastname, email, phone, role, is_active, created_at FROM users WHERE id = ? LIMIT 1';
      const [rows] = await conn.execute(query, [id]);
      return rows[0] || null;
    } finally {
      conn.release();
    }
  }

  /**
   * Récupérer tous les utilisateurs
   */
  static async findAll(page = 1, limit = 10) {
    const conn = await pool.getConnection();
    try {
      const offset = (page - 1) * limit;
      const query = 'SELECT id, firstname, lastname, email, phone, role, is_active, created_at FROM users LIMIT ? OFFSET ?';
      const [rows] = await conn.execute(query, [limit, offset]);
      const [countResult] = await conn.execute('SELECT COUNT(*) as total FROM users');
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
   * Mettre à jour un utilisateur
   */
  static async update(id, userData) {
    const conn = await pool.getConnection();
    try {
      const fields = [];
      const values = [];
      
      Object.entries(userData).forEach(([key, value]) => {
        if (value !== undefined) {
          fields.push(`${key} = ?`);
          values.push(value);
        }
      });
      
      values.push(id);
      const query = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;
      const [result] = await conn.execute(query, values);
      return result;
    } finally {
      conn.release();
    }
  }

  /**
   * Supprimer un utilisateur
   */
  static async delete(id) {
    const conn = await pool.getConnection();
    try {
      const query = 'DELETE FROM users WHERE id = ?';
      const [result] = await conn.execute(query, [id]);
      return result;
    } finally {
      conn.release();
    }
  }
}

module.exports = User;
