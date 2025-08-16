# 🎯 BestTodo - Application de Gestion de Tâches Moderne

Une application complète de gestion de tâches (To-Do List) développée avec les technologies les plus modernes : **Fastify + Prisma** pour le backend et **React + TailwindCSS + Bootstrap** pour le frontend.

## 🚀 Aperçu du projet

BestTodo est une application web moderne qui vous permet de :
- ✅ Gérer vos tâches personnelles de manière intuitive
- 🔐 Sécuriser vos données avec une authentification JWT
- 📱 Profiter d'une interface responsive et moderne
- ⏰ Gérer les dates d'échéance avec des alertes visuelles
- 🎨 Bénéficier d'animations fluides et d'une UX optimisée

## 🛠️ Technologies utilisées

### Backend (API)
- **Fastify** - Framework web rapide et léger
- **Prisma** - ORM moderne avec TypeScript
- **PostgreSQL/MySQL** - Base de données relationnelle
- **JWT** - Authentification sécurisée
- **bcryptjs** - Hashage des mots de passe
- **Joi** - Validation des données

### Frontend (Interface)
- **React.js** - Bibliothèque JavaScript moderne
- **TailwindCSS** - Framework CSS utilitaire
- **Bootstrap** - Composants UI responsives
- **Framer Motion** - Animations fluides
- **Axios** - Client HTTP pour les appels API
- **React Router** - Navigation côté client

## 📁 Structure du projet

```
bestTodo/
├── backend/                 # API Fastify + Prisma
│   ├── config/             # Configuration DB
│   ├── controllers/        # Logique des routes
│   ├── middlewares/        # Middlewares (auth, etc.)
│   ├── routes/            # Définition des routes
│   ├── services/          # Logique métier
│   ├── utils/             # Utilitaires (validation, crypto)
│   ├── prisma/            # Schéma et migrations
│   ├── .env               # Variables d'environnement
│   ├── server.js          # Point d'entrée API
│   └── README.md          # Documentation backend
│
├── frontend/              # Interface React
│   ├── src/
│   │   ├── components/    # Composants réutilisables
│   │   ├── pages/         # Pages de l'application
│   │   ├── services/      # Services API
│   │   ├── context/       # Context React (auth)
│   │   └── utils/         # Utilitaires frontend
│   ├── public/            # Fichiers statiques
│   ├── tailwind.config.js # Configuration TailwindCSS
│   └── README.md          # Documentation frontend
│
└── README.md              # Documentation générale
```

## ⚡ Démarrage rapide

### Prérequis
- Node.js (v18 ou supérieur)
- PostgreSQL ou MySQL
- npm ou yarn

### 1. Installation complète

```bash
# Cloner le projet
git clone <votre-repo>
cd bestTodo

# Backend - Installation et configuration
cd backend
npm install
# Configurer le fichier .env avec vos données de BDD
npm run db:migrate
npm run db:generate

# Frontend - Installation
cd ../frontend
npm install
```

### 2. Configuration

#### Backend (.env)
```env
DATABASE_URL="postgresql://username:password@localhost:5432/besttodo"
JWT_SECRET="votre-super-secret-jwt-très-sécurisé"
PORT=3001
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
```

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:3001/api
```

### 3. Lancement des serveurs

```bash
# Terminal 1 - Backend (port 3001)
cd backend
npm run dev

# Terminal 2 - Frontend (port 3000)
cd frontend
npm start
```

🎉 **Votre application est maintenant accessible sur http://localhost:3000**

## 🎨 Fonctionnalités principales

### 🔐 Authentification sécurisée
- **Inscription** avec validation complète des données
- **Connexion** avec gestion JWT automatique
- **Sécurité** : hashage bcrypt, protection CORS, validation serveur/client

### ✅ Gestion complète des tâches
- **CRUD complet** : Créer, lire, modifier, supprimer
- **Filtres dynamiques** : Toutes, En cours, Terminées, En retard
- **Dates d'échéance** : Sélecteur datetime avec alertes visuelles
- **Édition en ligne** : Modification rapide sans redirection
- **Multi-utilisateur** : Chaque utilisateur gère ses propres tâches

### 🎭 Interface moderne et animations
- **Design responsive** : Mobile, tablet, desktop
- **Animations Framer Motion** : Transitions fluides
- **TailwindCSS + Bootstrap** : Styles modernes et cohérents
- **UX optimisée** : Feedback temps réel, états de chargement

## 📚 Documentation détaillée

- [📖 Documentation Backend](backend/README.md) - API Fastify + Prisma
- [📖 Documentation Frontend](frontend/README.md) - Interface React
- [🔧 Guide de déploiement](#déploiement) - Mise en production

## 🚢 Déploiement

### Backend (Railway recommandé)
1. Connectez votre repo à Railway
2. Configurez les variables d'environnement de production
3. Railway déploiera automatiquement l'API

### Frontend (Vercel recommandé)
1. Connectez votre repo à Vercel
2. Configurez `REACT_APP_API_URL` avec l'URL de votre API
3. Vercel déploiera automatiquement l'interface

### Variables d'environnement de production

**Backend :**
```env
DATABASE_URL="postgresql://prod-url"
JWT_SECRET="secret-super-securise-production"
NODE_ENV="production"
FRONTEND_URL="https://votre-frontend.vercel.app"
```

**Frontend :**
```env
REACT_APP_API_URL=https://votre-backend.railway.app/api
```

## 🔒 Sécurité

- **Authentification JWT** sécurisée avec expiration
- **Hashage bcrypt** pour tous les mots de passe
- **Validation côté serveur** avec Joi
- **Protection CORS** configurée
- **Gestion d'erreurs** sans exposition de données sensibles
- **Middleware d'authentification** sur toutes les routes protégées

## 🎯 Bonnes pratiques implémentées

### Architecture
- **Séparation des responsabilités** : Controllers, Services, Routes
- **Architecture modulaire** : Code organisé et maintenable
- **Pattern MVC** côté serveur
- **Context API** pour l'état global côté client

### Code
- **Nommage cohérent** : camelCase JS, kebab-case CSS
- **Commentaires informatifs** en français
- **Gestion d'erreurs** complète
- **Validation des données** côté client et serveur

### UX/UI
- **Responsive design** : Mobile-first approach
- **Accessibilité** : Navigation clavier, contrastes WCAG
- **Performance** : Lazy loading, optimisations React
- **Feedback utilisateur** : Messages, animations, états de chargement

## 🐛 Problèmes courants et solutions

### Backend
1. **Erreur de connexion DB** → Vérifiez `DATABASE_URL`
2. **Token invalide** → Vérifiez `JWT_SECRET`
3. **Port déjà utilisé** → Changez `PORT` dans .env

### Frontend
1. **CORS** → Vérifiez `FRONTEND_URL` dans le backend
2. **API indisponible** → Vérifiez `REACT_APP_API_URL`
3. **Build fails** → Vérifiez les imports et dépendances

## 🤝 Contribution

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/NouvelleFonctionnalite`)
3. Committez vos changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/NouvelleFonctionnalite`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence "". Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

Développé avec ❤️ en utilisant les meilleures pratiques modernes du développement web.

---

## 🎁 Features bonus implémentées

- ✨ **Animations fluides** avec Framer Motion
- 📅 **Gestion intelligente des dates** (Aujourd'hui, Demain, En retard)
- 🎨 **Design system cohérent** avec TailwindCSS
- 🔄 **États de chargement** avec spinners animés
- 💬 **Messages de bienvenue** personnalisés
- 🎯 **Filtres dynamiques** avec compteurs en temps réel
- 📱 **Interface responsive** optimisée pour tous les appareils
- 🛡️ **Sécurité renforcée** avec validation multi-niveaux

**BestTodo** - L'application de gestion de tâches moderne que vous méritez ! 🚀
