const Service = require('../models/Service');

class ServiceController {
  /**
   * Créer un service
   */
  static async create(req, res) {
    try {
      const { name, description, icon, price } = req.body;

      if (!name || !description) {
        return res.status(400).json({
          status: 'error',
          message: 'Name and description are required',
        });
      }

      const result = await Service.create({
        name,
        description,
        icon: icon || 'fas fa-cog',
        price: price ? parseFloat(price) : null,
      });

      res.status(201).json({
        status: 'success',
        message: 'Service created successfully',
        data: {
          id: result.insertId,
        },
      });
    } catch (error) {
      console.error('Service create error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to create service',
      });
    }
  }

  /**
   * Obtenir tous les services
   */
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await Service.findAll(page, limit);
      res.status(200).json({
        status: 'success',
        data: result,
      });
    } catch (error) {
      console.error('Get services error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch services',
      });
    }
  }

  /**
   * Obtenir un service par ID
   */
  static async getById(req, res) {
    try {
      const service = await Service.findById(req.params.id);
      if (!service) {
        return res.status(404).json({
          status: 'error',
          message: 'Service not found',
        });
      }

      res.status(200).json({
        status: 'success',
        data: service,
      });
    } catch (error) {
      console.error('Get service error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch service',
      });
    }
  }

  /**
   * Mettre à jour un service
   */
  static async update(req, res) {
    try {
      const service = await Service.findById(req.params.id);
      if (!service) {
        return res.status(404).json({
          status: 'error',
          message: 'Service not found',
        });
      }

      const { name, description, icon, price } = req.body;
      const updateData = {};

      if (name !== undefined) updateData.name = name;
      if (description !== undefined) updateData.description = description;
      if (icon !== undefined) updateData.icon = icon;
      if (price !== undefined) updateData.price = price ? parseFloat(price) : null;

      await Service.update(req.params.id, updateData);

      res.status(200).json({
        status: 'success',
        message: 'Service updated successfully',
      });
    } catch (error) {
      console.error('Service update error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to update service',
      });
    }
  }

  /**
   * Supprimer un service
   */
  static async delete(req, res) {
    try {
      const service = await Service.findById(req.params.id);
      if (!service) {
        return res.status(404).json({
          status: 'error',
          message: 'Service not found',
        });
      }

      await Service.delete(req.params.id);

      res.status(200).json({
        status: 'success',
        message: 'Service deleted successfully',
      });
    } catch (error) {
      console.error('Service delete error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to delete service',
      });
    }
  }
}

module.exports = ServiceController;
