const Contact = require('../models/Contact');

class ContactController {
  /**
   * Créer un message de contact
   */
  static async create(req, res) {
    try {
      const { firstname, lastname, email, phone, subject, message } = req.body;

      // Validation
      if (!firstname || !lastname || !email || !subject || !message) {
        return res.status(400).json({
          status: 'error',
          message: 'All fields are required',
        });
      }

      const result = await Contact.create({
        firstname,
        lastname,
        email,
        phone,
        subject,
        message,
      });

      res.status(201).json({
        status: 'success',
        message: 'Message sent successfully',
        data: {
          id: result.insertId,
        },
      });
    } catch (error) {
      console.error('Contact create error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to send message',
      });
    }
  }

  /**
   * Obtenir tous les messages (admin)
   */
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await Contact.findAll(page, limit);
      res.status(200).json({
        status: 'success',
        data: result,
      });
    } catch (error) {
      console.error('Get contacts error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch contacts',
      });
    }
  }

  /**
   * Marquer un message comme lu
   */
  static async markAsRead(req, res) {
    try {
      const contact = await Contact.findById(req.params.id);
      if (!contact) {
        return res.status(404).json({
          status: 'error',
          message: 'Contact not found',
        });
      }

      await Contact.markAsRead(req.params.id);

      res.status(200).json({
        status: 'success',
        message: 'Message marked as read',
      });
    } catch (error) {
      console.error('Mark as read error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to update message',
      });
    }
  }

  /**
   * Supprimer un message
   */
  static async delete(req, res) {
    try {
      const contact = await Contact.findById(req.params.id);
      if (!contact) {
        return res.status(404).json({
          status: 'error',
          message: 'Contact not found',
        });
      }

      await Contact.delete(req.params.id);

      res.status(200).json({
        status: 'success',
        message: 'Message deleted successfully',
      });
    } catch (error) {
      console.error('Contact delete error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to delete message',
      });
    }
  }
}

module.exports = ContactController;
