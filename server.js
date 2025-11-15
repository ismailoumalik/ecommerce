require('dotenv').config();
const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const fileUpload = require('express-fileupload');

const app = express();

// ============== MIDDLEWARES DE SÉCURITÉ ==============
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com", "https://code.jquery.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
      imgSrc: ["'self'", "data:", "https:"],
      fontSrc: ["'self'", "https://cdnjs.cloudflare.com"],
    },
  },
}));
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// ============== MIDDLEWARES DE TRAITEMENT ==============
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(fileUpload({
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
}));

// ============== FICHIERS STATIQUES ==============
app.use(express.static(path.join(__dirname, 'public')));

// ============== VUE ENGINE ==============
app.set('view engine', 'html');
app.set('views', path.join(__dirname, 'views'));
app.engine('html', require('ejs').renderFile);

// ============== ROUTES ==============
// API Routes
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/products', require('./src/routes/productRoutes'));
app.use('/api/services', require('./src/routes/serviceRoutes'));
app.use('/api/users', require('./src/routes/userRoutes'));
app.use('/api/contacts', require('./src/routes/contactRoutes'));
app.use('/api/media', require('./src/routes/mediaRoutes'));
app.use('/api/cart', require('./src/routes/cartRoutes'));
app.use('/api/orders', require('./src/routes/orderRoutes'));

// Frontend Routes
app.use('/', require('./src/routes/pageRoutes'));

// ============== ERROR HANDLING ==============
// 404 Handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// Error middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
  });
});

// ============== DÉMARRAGE DU SERVEUR ==============
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║                                        ║
║    🚀 ECOM PROFESSIONAL WEBSITE 🚀   ║
║                                        ║
║    Server is running on:               ║
║    http://localhost:${PORT}                 ║
║                                        ║
╚════════════════════════════════════════╝
  `);
});

module.exports = app;
