const jwt = require('jsonwebtoken');

/**
 * Middleware d'authentification
 * Vérifie le token JWT dans l'en-tête Authorization
 */
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      status: 'error',
      message: 'Access token required',
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        status: 'error',
        message: 'Invalid or expired token',
      });
    }
    req.user = user;
    next();
  });
};

/**
 * Middleware de vérification des droits admin
 */
const authorizeAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      status: 'error',
      message: 'Admin access required',
    });
  }
  next();
};

/**
 * Middleware pour les erreurs de validation
 */
const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation error',
        details: error.details,
      });
    }
    req.validated = value;
    next();
  };
};

module.exports = {
  authenticateToken,
  authorizeAdmin,
  validateRequest,
};
