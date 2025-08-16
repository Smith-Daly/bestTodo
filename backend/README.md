# 🔧 BestTodo Backend - API Fastify + Prisma

Backend de l'application BestTodo développé avec **Fastify** et **Prisma ORM**.

## 🚀 Technologies utilisées

- **Fastify** : Framework web rapide et léger
- **Prisma** : ORM moderne pour base de données
- **PostgreSQL** : Base de données (MySQL également supporté)
- **JWT** : Authentification sécurisée
- **bcryptjs** : Hashage des mots de passe
- **Joi** : Validation des données

## 📁 Structure du projet

```
backend/
├── config/           # Configuration de la base de données
├── controllers/      # Contrôleurs (logique des routes)
├── middlewares/      # Middlewares (authentification, etc.)
├── routes/          # Définition des routes API
├── services/        # Services (logique métier)
├── utils/           # Utilitaires (validation, crypto)
├── prisma/          # Schéma et migrations Prisma
├── .env             # Variables d'environnement
├── server.js        # Point d'entrée de l'application
└── package.json     # Dépendances et scripts
```

## ⚙️ Installation et configuration

### 1. Installation des dépendances

```bash
npm install
```

### 2. Configuration de la base de données

Modifiez le fichier `.env` avec vos informations de base de données :

```env
# PostgreSQL (recommandé)
DATABASE_URL="postgresql://username:password@localhost:5432/besttodo?schema=public"

# Ou MySQL
# DATABASE_URL="mysql://username:password@localhost:3306/besttodo"

JWT_SECRET="votre-super-secret-jwt-très-sécurisé"
PORT=3001
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
```

### 3. Initialisation de la base de données

```bash
# Générer le client Prisma
npm run db:generate

# Appliquer les migrations
npm run db:migrate

# (Optionnel) Ouvrir Prisma Studio pour visualiser les données
npm run db:studio
```

## 🎯 Scripts disponibles

```bash
# Développement (avec rechargement automatique)
npm run dev

# Production
npm start

# Base de données
npm run db:migrate    # Appliquer les migrations
npm run db:generate   # Générer le client Prisma
npm run db:studio     # Ouvrir Prisma Studio
npm run db:reset      # Réinitialiser la base de données
```

## 📚 API Endpoints

### 🔐 Authentification

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/inscription` | Créer un compte utilisateur |
| POST | `/api/auth/connexion` | Se connecter |
| GET | `/api/auth/verifier-token` | Vérifier un token JWT |

### ✅ Tâches (To-do)

*Toutes les routes nécessitent une authentification JWT*

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/todos` | Récupérer ses tâches |
| POST | `/api/todos` | Créer une tâche |
| PUT | `/api/todos/:id` | Modifier une tâche |
| DELETE | `/api/todos/:id` | Supprimer une tâche |

## 📄 Exemples d'utilisation

### Inscription

```bash
curl -X POST http://localhost:3001/api/auth/inscription \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jean.dupont@example.com",
    "nom": "Dupont",
    "prenom": "Jean",
    "motDePasse": "motdepasse123"
  }'
```

### Connexion

```bash
curl -X POST http://localhost:3001/api/auth/connexion \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jean.dupont@example.com",
    "motDePasse": "motdepasse123"
  }'
```

### Créer une tâche

```bash
curl -X POST http://localhost:3001/api/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "titre": "Apprendre Fastify",
    "description": "Étudier la documentation officielle",
    "dateEcheance": "2024-01-15T10:00:00.000Z"
  }'
```

## 🔒 Sécurité

- **Hashage des mots de passe** avec bcryptjs
- **Tokens JWT** pour l'authentification
- **Validation des données** côté serveur avec Joi
- **Protection CORS** configurée
- **Gestion des erreurs** sécurisée

## 🚢 Déploiement

### Railway (recommandé)

1. Connectez votre repo GitHub à Railway
2. Configurez les variables d'environnement
3. Railway déploiera automatiquement

### Variables d'environnement de production

```env
DATABASE_URL="votre-url-de-base-de-donnees-production"
JWT_SECRET="secret-super-securise-production"
PORT=3001
NODE_ENV="production"
FRONTEND_URL="https://votre-frontend-url.com"
```

## 🐛 Débogage

### Logs

Le serveur affiche des logs détaillés en mode développement.

### Prisma Studio

```bash
npm run db:studio
```

Ouvre une interface web pour visualiser et modifier les données.

### Problèmes courants

1. **Erreur de connexion DB** : Vérifiez `DATABASE_URL`
2. **Token invalide** : Vérifiez `JWT_SECRET`
3. **CORS** : Vérifiez `FRONTEND_URL`

---

✨ **API développée avec les meilleures pratiques Fastify et Prisma**
