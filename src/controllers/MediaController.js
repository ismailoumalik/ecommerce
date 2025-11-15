const path = require('path');
const sharp = require('sharp');
const fs = require('fs').promises;

class MediaController {
  /**
   * Uploader une image
   */
  static async upload(req, res) {
    try {
      if (!req.files || !req.files.file) {
        return res.status(400).json({
          status: 'error',
          message: 'No file provided',
        });
      }

      const file = req.files.file;

      // Validation
      const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
      if (!allowedMimes.includes(file.mimetype)) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid file type. Only images are allowed',
        });
      }

      if (file.size > 5 * 1024 * 1024) {
        return res.status(400).json({
          status: 'error',
          message: 'File size exceeds 5MB limit',
        });
      }

      // Générer un nom unique
      const filename = `media_${Date.now()}_${Math.random().toString(36).substr(2, 9)}.webp`;
      const uploadPath = path.join(__dirname, `../../public/uploads/${filename}`);

      // Optimiser et convertir en WebP
      await sharp(file.data)
        .resize(1920, 1920, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(uploadPath);

      res.status(200).json({
        status: 'success',
        message: 'File uploaded successfully',
        data: {
          filename,
          path: `/uploads/${filename}`,
          size: file.size,
          type: file.mimetype,
        },
      });
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to upload file',
      });
    }
  }

  /**
   * Supprimer une image
   */
  static async delete(req, res) {
    try {
      const { filename } = req.body;

      if (!filename) {
        return res.status(400).json({
          status: 'error',
          message: 'Filename is required',
        });
      }

      const imagePath = path.join(__dirname, `../../public/uploads/${filename}`);

      // Vérifier que le fichier existe dans le dossier uploads
      if (!imagePath.includes('uploads')) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid file path',
        });
      }

      await fs.unlink(imagePath);

      res.status(200).json({
        status: 'success',
        message: 'File deleted successfully',
      });
    } catch (error) {
      console.error('Delete error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to delete file',
      });
    }
  }
}

module.exports = MediaController;
