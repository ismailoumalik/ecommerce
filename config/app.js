// Configuration générale de l'application
module.exports = {
  app: {
    name: 'Ecom Professional',
    version: '1.0.0',
    description: 'Professional E-commerce Website with Admin Dashboard',
  },
  api: {
    baseUrl: 'http://localhost:3000',
    prefix: '/api',
  },
  uploads: {
    maxSize: 5 * 1024 * 1024, // 5MB
    allowedMimes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    uploadDir: process.env.UPLOAD_PATH || 'public/uploads',
  },
  jwt: {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  },
  pagination: {
    limit: 10,
    page: 1,
  },
};
