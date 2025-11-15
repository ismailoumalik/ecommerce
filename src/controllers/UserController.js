const User = require('../models/User');
const bcrypt = require('bcryptjs');

class UserController {
  /**
   * Obtenir tous les utilisateurs (admin)
   */
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await User.findAll(page, limit);
      res.status(200).json({
        status: 'success',
        data: result,
      });
    } catch (error) {
      console.error('Get users error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch users',
      });
    }
  }

  /**
   * Obtenir un utilisateur par ID
   */
  static async getById(req, res) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({
          status: 'error',
          message: 'User not found',
        });
      }

      res.status(200).json({
        status: 'success',
        data: user,
      });
    } catch (error) {
      console.error('Get user error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch user',
      });
    }
  }

  /**
   * Mettre à jour un utilisateur
   */
  static async update(req, res) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({
          status: 'error',
          message: 'User not found',
        });
      }

      const { firstname, lastname, phone, role, is_active } = req.body;
      const updateData = {};

      if (firstname !== undefined) updateData.firstname = firstname;
      if (lastname !== undefined) updateData.lastname = lastname;
      if (phone !== undefined) updateData.phone = phone;
      if (role !== undefined) updateData.role = role;
      if (is_active !== undefined) updateData.is_active = is_active;

      await User.update(req.params.id, updateData);

      res.status(200).json({
        status: 'success',
        message: 'User updated successfully',
      });
    } catch (error) {
      console.error('User update error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to update user',
      });
    }
  }

  /**
   * Supprimer un utilisateur
   */
  static async delete(req, res) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({
          status: 'error',
          message: 'User not found',
        });
      }

      await User.delete(req.params.id);

      res.status(200).json({
        status: 'success',
        message: 'User deleted successfully',
      });
    } catch (error) {
      console.error('User delete error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to delete user',
      });
    }
  }
}

module.exports = UserController;
