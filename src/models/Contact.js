const pool = require('../../config/database');

class Contact {
  /**
   * Créer un nouveau message de contact
   */
  static async create(contactData) {
    const conn = await pool.getConnection();
    try {
      const query = `
        INSERT INTO contacts (firstname, lastname, email, phone, subject, message, is_read, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
      `;
      const [result] = await conn.execute(query, [
        contactData.firstname,
        contactData.lastname,
        contactData.email,
        contactData.phone || null,
        contactData.subject,
        contactData.message,
        false,
      ]);
      return result;
    } finally {
      conn.release();
    }
  }

  /**
   * Récupérer tous les messages
   */
  static async findAll(page = 1, limit = 10) {
    const conn = await pool.getConnection();
    try {
      const offset = (page - 1) * limit;
      const query = 'SELECT * FROM contacts ORDER BY created_at DESC LIMIT ? OFFSET ?';
      const [rows] = await conn.execute(query, [limit, offset]);
      const [countResult] = await conn.execute('SELECT COUNT(*) as total FROM contacts');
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
   * Trouver un message par ID
   */
  static async findById(id) {
    const conn = await pool.getConnection();
    try {
      const query = 'SELECT * FROM contacts WHERE id = ? LIMIT 1';
      const [rows] = await conn.execute(query, [id]);
      return rows[0] || null;
    } finally {
      conn.release();
    }
  }

  /**
   * Marquer comme lu
   */
  static async markAsRead(id) {
    const conn = await pool.getConnection();
    try {
      const query = 'UPDATE contacts SET is_read = 1 WHERE id = ?';
      const [result] = await conn.execute(query, [id]);
      return result;
    } finally {
      conn.release();
    }
  }

  /**
   * Supprimer un message
   */
  static async delete(id) {
    const conn = await pool.getConnection();
    try {
      const query = 'DELETE FROM contacts WHERE id = ?';
      const [result] = await conn.execute(query, [id]);
      return result;
    } finally {
      conn.release();
    }
  }
}

module.exports = Contact;
