const Product = require('../models/Product');
const path = require('path');
const sharp = require('sharp');
const fs = require('fs').promises;

class ProductController {
  /**
   * Créer un produit
   */
  static async create(req, res) {
    try {
      const { name, description, category, price, stock } = req.body;

      if (!name || !description || !price) {
        return res.status(400).json({
          status: 'error',
          message: 'Name, description, and price are required',
        });
      }

      let imagePath = null;
      if (req.files && req.files.image) {
        const image = req.files.image;
        const filename = `product_${Date.now()}.webp`;
        const uploadPath = path.join(__dirname, `../../public/uploads/${filename}`);

        await sharp(image.data)
          .resize(400, 400, { fit: 'cover' })
          .webp({ quality: 80 })
          .toFile(uploadPath);

        imagePath = `/uploads/${filename}`;
      }

      const result = await Product.create({
        name,
        description,
        category,
        price: parseFloat(price),
        stock: parseInt(stock) || 0,
        image: imagePath,
      });

      res.status(201).json({
        status: 'success',
        message: 'Product created successfully',
        data: {
          id: result.insertId,
        },
      });
    } catch (error) {
      console.error('Product create error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to create product',
      });
    }
  }

  /**
   * Obtenir tous les produits
   */
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const filters = {
        category: req.query.category,
        search: req.query.search,
      };

      const result = await Product.findAll(page, limit, filters);
      res.status(200).json({
        status: 'success',
        data: result,
      });
    } catch (error) {
      console.error('Get products error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch products',
      });
    }
  }

  /**
   * Obtenir un produit par ID
   */
  static async getById(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: 'Product not found',
        });
      }

      res.status(200).json({
        status: 'success',
        data: product,
      });
    } catch (error) {
      console.error('Get product error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch product',
      });
    }
  }

  /**
   * Mettre à jour un produit
   */
  static async update(req, res) {
    try {
      const { name, description, category, price, stock } = req.body;
      const product = await Product.findById(req.params.id);

      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: 'Product not found',
        });
      }

      let imagePath = product.image;
      if (req.files && req.files.image) {
        // Supprimer l'ancienne image
        if (product.image) {
          const oldImagePath = path.join(__dirname, `../../public${product.image}`);
          try {
            await fs.unlink(oldImagePath);
          } catch (e) {
            // Image not found
          }
        }

        const image = req.files.image;
        const filename = `product_${Date.now()}.webp`;
        const uploadPath = path.join(__dirname, `../../public/uploads/${filename}`);

        await sharp(image.data)
          .resize(400, 400, { fit: 'cover' })
          .webp({ quality: 80 })
          .toFile(uploadPath);

        imagePath = `/uploads/${filename}`;
      }

      const updateData = {};
      if (name !== undefined) updateData.name = name;
      if (description !== undefined) updateData.description = description;
      if (category !== undefined) updateData.category = category;
      if (price !== undefined) updateData.price = parseFloat(price);
      if (stock !== undefined) updateData.stock = parseInt(stock);
      if (imagePath) updateData.image = imagePath;

      await Product.update(req.params.id, updateData);

      res.status(200).json({
        status: 'success',
        message: 'Product updated successfully',
      });
    } catch (error) {
      console.error('Product update error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to update product',
      });
    }
  }

  /**
   * Supprimer un produit
   */
  static async delete(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: 'Product not found',
        });
      }

      // Supprimer l'image
      if (product.image) {
        const imagePath = path.join(__dirname, `../../public${product.image}`);
        try {
          await fs.unlink(imagePath);
        } catch (e) {
          // Image not found
        }
      }

      await Product.delete(req.params.id);

      res.status(200).json({
        status: 'success',
        message: 'Product deleted successfully',
      });
    } catch (error) {
      console.error('Product delete error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to delete product',
      });
    }
  }
}

module.exports = ProductController;
