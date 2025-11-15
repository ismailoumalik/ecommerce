# ECOM Professional - API Tests

Cette collection contient tous les endpoints API pour tester facilement avec Postman ou similaire.

## 🔐 AUTHENTIFICATION

### 1. Register (Inscription)
```
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "firstname": "John",
  "lastname": "Doe",
  "email": "john@example.com",
  "password": "Password123!",
  "confirmPassword": "Password123!"
}
```

### 2. Login (Connexion)
```
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@ecom.local",
  "password": "Admin@123456"
}
```

Réponse:
```json
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "firstname": "Admin",
      "lastname": "User",
      "email": "admin@ecom.local",
      "role": "admin"
    }
  }
}
```

### 3. Get Profile (Profil de l'utilisateur)
```
GET http://localhost:3000/api/auth/profile
Authorization: Bearer {token}
```


## 📦 PRODUITS

### 4. Lister tous les produits
```
GET http://localhost:3000/api/products
GET http://localhost:3000/api/products?page=1&limit=10
GET http://localhost:3000/api/products?category=electronics
GET http://localhost:3000/api/products?search=laptop
```

### 5. Obtenir un produit
```
GET http://localhost:3000/api/products/1
```

### 6. Créer un produit (Admin)
```
POST http://localhost:3000/api/products
Authorization: Bearer {admin_token}
Content-Type: multipart/form-data

name=Laptop Professionnel
description=Un excellent laptop pour le travail professionnel
category=electronics
price=1299.99
stock=50
image=(fichier image)
```

### 7. Modifier un produit (Admin)
```
PUT http://localhost:3000/api/products/1
Authorization: Bearer {admin_token}
Content-Type: multipart/form-data

name=Laptop Professionnel Mis à jour
description=Description mise à jour
price=1199.99
stock=45
image=(optionnel)
```

### 8. Supprimer un produit (Admin)
```
DELETE http://localhost:3000/api/products/1
Authorization: Bearer {admin_token}
```


## 🛠️ SERVICES

### 9. Lister tous les services
```
GET http://localhost:3000/api/services
GET http://localhost:3000/api/services?page=1&limit=10
```

### 10. Obtenir un service
```
GET http://localhost:3000/api/services/1
```

### 11. Créer un service (Admin)
```
POST http://localhost:3000/api/services
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "title": "Consulting IT",
  "description": "Services de conseil en technologie de l'information",
  "icon": "fas fa-chart-line",
  "price": 150.00
}
```

### 12. Modifier un service (Admin)
```
PUT http://localhost:3000/api/services/1
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "title": "Consulting IT Avancé",
  "description": "Services de conseil en technologie avancée",
  "icon": "fas fa-brain",
  "price": 200.00
}
```

### 13. Supprimer un service (Admin)
```
DELETE http://localhost:3000/api/services/1
Authorization: Bearer {admin_token}
```


## 👥 UTILISATEURS

### 14. Lister tous les utilisateurs (Admin)
```
GET http://localhost:3000/api/users
Authorization: Bearer {admin_token}
GET http://localhost:3000/api/users?page=1&limit=10
```

### 15. Obtenir un utilisateur (Admin)
```
GET http://localhost:3000/api/users/2
Authorization: Bearer {admin_token}
```

### 16. Modifier un utilisateur (Admin)
```
PUT http://localhost:3000/api/users/2
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "firstname": "Jane",
  "lastname": "Smith",
  "phone": "+1234567890",
  "role": "admin",
  "is_active": true
}
```

### 17. Supprimer un utilisateur (Admin)
```
DELETE http://localhost:3000/api/users/2
Authorization: Bearer {admin_token}
```


## 📧 CONTACTS / MESSAGES

### 18. Envoyer un message (Public)
```
POST http://localhost:3000/api/contacts
Content-Type: application/json

{
  "firstname": "Michel",
  "lastname": "Durant",
  "email": "michel@example.com",
  "phone": "+33123456789",
  "subject": "Demande d'information",
  "message": "Je souhaiterais avoir plus d'informations sur vos services."
}
```

### 19. Lister les messages (Admin)
```
GET http://localhost:3000/api/contacts
Authorization: Bearer {admin_token}
GET http://localhost:3000/api/contacts?page=1&limit=10
```

### 20. Marquer un message comme lu (Admin)
```
PUT http://localhost:3000/api/contacts/1/read
Authorization: Bearer {admin_token}
```

### 21. Supprimer un message (Admin)
```
DELETE http://localhost:3000/api/contacts/1
Authorization: Bearer {admin_token}
```


## 🖼️ MÉDIAS

### 22. Upload une image (Admin)
```
POST http://localhost:3000/api/media/upload
Authorization: Bearer {admin_token}
Content-Type: multipart/form-data

file=(fichier image)
```

Réponse:
```json
{
  "status": "success",
  "data": {
    "filename": "media_1700000000000_abc123.webp",
    "path": "/uploads/media_1700000000000_abc123.webp",
    "size": 125000,
    "type": "image/webp"
  }
}
```

### 23. Supprimer une image (Admin)
```
DELETE http://localhost:3000/api/media/delete
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "filename": "media_1700000000000_abc123.webp"
}
```


## 💡 CONSEILS

1. **Sauvegarder le token JWT**
   Après la connexion, copier le token et l'utiliser dans toutes les requêtes protégées

2. **Format d'autorisation**
   Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

3. **Pagination**
   Ajouter ?page=X&limit=Y à toute requête GET listant des ressources

4. **Erreurs communes**
   - 401: Token manquant ou invalide
   - 403: Permission insuffisante (admin required)
   - 404: Ressource non trouvée
   - 400: Données invalides

5. **Importer dans Postman**
   1. Créer une nouvelle collection
   2. Copier les requêtes ci-dessus
   3. Ajouter des variables: {{base_url}} = http://localhost:3000
   4. Ajouter une variable: {{token}} = votre_token_jwt


## 🧪 SCÉNARIO DE TEST COMPLET

1. Register: POST /api/auth/register
2. Login: POST /api/auth/login (obtenir le token)
3. Create Product: POST /api/products (avec token admin)
4. Get Products: GET /api/products
5. Update Product: PUT /api/products/1 (avec token admin)
6. Create Service: POST /api/services (avec token admin)
7. Get Services: GET /api/services
8. Send Contact Message: POST /api/contacts
9. Get Contacts: GET /api/contacts (avec token admin)
10. Delete Product: DELETE /api/products/1 (avec token admin)


---

**Dernière mise à jour**: Novembre 2025
**Version API**: 1.0.0
