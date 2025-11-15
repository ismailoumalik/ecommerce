# ECOM Professional - E-Commerce Website

Un site e-commerce professionnel, moderne et responsive construit avec **Node.js/Express**, **MySQL** et **JavaScript vanilla**.

## 📋 Fonctionnalités

### Frontend
- ✅ Page d'accueil moderne avec slider
- ✅ Menu de navigation responsive
- ✅ Pages : À propos, Services, Produits, Contact
- ✅ Formulaire de contact avec validation
- ✅ Design moderne et professionnel
- ✅ SEO optimisé
- ✅ Animations fluides
- ✅ Mobile-friendly

### Backend
- ✅ API RESTful avec Express.js
- ✅ Authentification JWT
- ✅ Gestion de base de données MySQL
- ✅ Upload et compression d'images (Sharp)
- ✅ Rate limiting et sécurité
- ✅ Validation de données

### Admin Dashboard
- ✅ Gestion des produits (CRUD)
- ✅ Gestion des services (CRUD)
- ✅ Gestion des utilisateurs
- ✅ Consultation des messages de contact
- ✅ Gestion des médias/images
- ✅ Statistiques en temps réel

## 🚀 Installation & Configuration

### Prérequis
- Node.js 14+ et npm
- MySQL Server
- XAMPP (ou un serveur local)

### Étape 1 : Installation

```bash
cd c:\xampp\htdocs\Ecom
npm install
```

### Étape 2 : Configuration

1. **Créer le fichier `.env`** depuis `.env.example` :

```bash
copy .env.example .env
```

2. **Éditer `.env`** avec vos paramètres MySQL :

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ecom_db
DB_PORT=3306

JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

UPLOAD_PATH=public/uploads
```

### Étape 3 : Initialiser la Base de Données

```bash
npm run db:init
```

Cela va :
- Créer la base de données `ecom_db`
- Créer toutes les tables nécessaires
- Créer un compte admin par défaut :
  - **Email** : `admin@ecom.local`
  - **Mot de passe** : `Admin@123456`

### Étape 4 : Démarrer le Serveur

**Mode développement** (avec rechargement automatique) :
```bash
npm run dev
```

**Mode production** :
```bash
npm start
```

Le site sera accessible à : **http://localhost:3000**

## 📁 Structure du Projet

```
Ecom/
├── config/                    # Configuration
│   ├── app.js                # Configuration de l'app
│   └── database.js           # Configuration MySQL
├── database/
│   └── init.js               # Script d'initialisation BD
├── public/                   # Fichiers statiques
│   ├── css/
│   │   └── style.css         # Styles personnalisés
│   ├── js/
│   │   ├── main.js           # JS frontend
│   │   └── admin.js          # JS dashboard admin
│   ├── images/               # Images du site
│   └── uploads/              # Images uploadées
├── src/
│   ├── controllers/          # Contrôleurs (logique métier)
│   │   ├── AuthController.js
│   │   ├── ProductController.js
│   │   ├── ServiceController.js
│   │   ├── ContactController.js
│   │   ├── UserController.js
│   │   ├── MediaController.js
│   │   └── PageController.js
│   ├── models/               # Modèles de données
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Service.js
│   │   └── Contact.js
│   ├── middleware/           # Middlewares (auth, validation)
│   │   └── authMiddleware.js
│   ├── routes/               # Définition des routes
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── serviceRoutes.js
│   │   ├── userRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── mediaRoutes.js
│   │   └── pageRoutes.js
│   └── utils/                # Utilitaires
├── views/                    # Templates HTML
│   ├── layout.html           # Layout principal
│   ├── index.html            # Page d'accueil
│   ├── about.html            # À propos
│   ├── services.html         # Services
│   ├── products.html         # Produits
│   ├── contact.html          # Contact
│   ├── admin/
│   │   └── dashboard.html    # Dashboard admin
│   └── partials/             # Composants réutilisables
├── .env.example              # Exemple de configuration
├── .gitignore                # Fichiers à ignorer
├── package.json              # Dépendances npm
├── server.js                 # Point d'entrée
└── README.md                 # Ce fichier
```

## 🔐 Authentification

### Inscription
```
POST /api/auth/register
Content-Type: application/json

{
  "firstname": "John",
  "lastname": "Doe",
  "email": "john@example.com",
  "password": "Password123!",
  "confirmPassword": "Password123!"
}
```

### Connexion
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@ecom.local",
  "password": "Admin@123456"
}
```

Réponse :
```json
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": 1,
      "firstname": "Admin",
      "email": "admin@ecom.local",
      "role": "admin"
    }
  }
}
```

## 📡 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/profile` - Profil utilisateur (protégé)

### Produits
- `GET /api/products` - Lister tous les produits
- `GET /api/products/:id` - Détails d'un produit
- `POST /api/products` - Créer un produit (admin)
- `PUT /api/products/:id` - Modifier un produit (admin)
- `DELETE /api/products/:id` - Supprimer un produit (admin)

### Services
- `GET /api/services` - Lister tous les services
- `GET /api/services/:id` - Détails d'un service
- `POST /api/services` - Créer un service (admin)
- `PUT /api/services/:id` - Modifier un service (admin)
- `DELETE /api/services/:id` - Supprimer un service (admin)

### Utilisateurs (Admin)
- `GET /api/users` - Lister les utilisateurs
- `GET /api/users/:id` - Détails d'un utilisateur
- `PUT /api/users/:id` - Modifier un utilisateur
- `DELETE /api/users/:id` - Supprimer un utilisateur

### Messages de Contact
- `POST /api/contacts` - Envoyer un message
- `GET /api/contacts` - Lister les messages (admin)
- `PUT /api/contacts/:id/read` - Marquer comme lu (admin)
- `DELETE /api/contacts/:id` - Supprimer un message (admin)

### Médias
- `POST /api/media/upload` - Uploader une image
- `DELETE /api/media/delete` - Supprimer une image

## 🎨 Personnalisation

### Modifier les couleurs
Éditer `/public/css/style.css` :
```css
:root {
    --primary: #667eea;      /* Couleur primaire */
    --secondary: #764ba2;    /* Couleur secondaire */
}
```

### Ajouter des produits
Via le dashboard admin ou l'API :
```
POST /api/products
Authorization: Bearer {token}
Content-Type: multipart/form-data

name=Produit&description=Description&price=29.99&stock=100&category=electronics
```

## 🔒 Sécurité

- ✅ Authentification JWT
- ✅ Hash des mots de passe (bcryptjs)
- ✅ Rate limiting
- ✅ Headers de sécurité (Helmet)
- ✅ Validation des entrées
- ✅ Protection CORS
- ✅ Validation des fichiers uploadés

## 📊 Base de Données

### Tables
- **users** - Utilisateurs du système
- **products** - Produits disponibles
- **services** - Services proposés
- **contacts** - Messages de contact reçus

### Indices
- Recherche full-text sur les produits
- Index sur email, role, catégorie

## 🚀 Déploiement

### Pour un hébergement en ligne :

1. **Installer Node.js et MySQL** sur le serveur
2. **Uploader les fichiers** du projet
3. **Installer les dépendances** : `npm install`
4. **Créer le fichier `.env`** avec les paramètres de production
5. **Initialiser la BD** : `npm run db:init`
6. **Démarrer le serveur** : `npm start`
7. **Configurer un reverse proxy** (Nginx/Apache)

### Variables d'environnement recommandées (production)
```env
NODE_ENV=production
JWT_SECRET=un_secret_super_long_et_securise
DB_HOST=db.example.com
DB_PASSWORD=mot_de_passe_securise
```

## 🛠️ Dépannage

### Erreur : "Cannot find module 'express'"
```bash
npm install
```

### Erreur de connexion à la base de données
- Vérifier que MySQL est démarré
- Vérifier les paramètres dans `.env`
- Vérifier les permissions MySQL

### Port 3000 déjà utilisé
Modifier le port dans `.env` :
```env
PORT=3001
```

## 📞 Support

Pour les problèmes :
1. Vérifier les logs dans la console
2. Vérifier la configuration `.env`
3. Vérifier l'état de MySQL
4. Consulter la documentation des dépendances

## 📝 Licences

- Express.js : MIT
- Bootstrap : MIT
- Font Awesome : CC BY 4.0
- Sharp : Apache 2.0

## 🎯 Améliorations futures

- [ ] Système de panier et commandes
- [ ] Intégration paiement (Stripe)
- [ ] Système de notation/avis
- [ ] Blog/Articles
- [ ] Notification par email
- [ ] PWA (Progressive Web App)
- [ ] Multi-langue

---

**Créé avec ❤️ pour les professionnels de l'e-commerce**

Version: 1.0.0 | Dernière mise à jour: Novembre 2025
