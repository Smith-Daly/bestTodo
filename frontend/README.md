# 🧑‍💻 BestTodo Frontend - React + TailwindCSS + Bootstrap

Frontend de l'application BestTodo développé avec **React.js**, **TailwindCSS** et **Bootstrap**.

## 🚀 Technologies utilisées

- **React.js** : Bibliothèque JavaScript pour l'interface utilisateur
- **React Router** : Navigation côté client
- **TailwindCSS** : Framework CSS utilitaire moderne
- **Bootstrap** : Composants UI responsives
- **Framer Motion** : Animations fluides et modernes
- **Axios** : Client HTTP pour les appels API
- **Context API** : Gestion d'état pour l'authentification

## 📁 Structure du projet

```
frontend/
├── public/              # Fichiers statiques
├── src/
│   ├── components/      # Composants réutilisables
│   ├── pages/          # Pages de l'application
│   ├── services/       # Services API (axios)
│   ├── context/        # Context React (auth)
│   ├── hooks/          # Hooks personnalisés
│   ├── utils/          # Utilitaires
│   ├── App.js          # Composant principal
│   ├── index.js        # Point d'entrée
│   └── index.css       # Styles TailwindCSS
├── tailwind.config.js  # Configuration TailwindCSS
└── package.json        # Dépendances et scripts
```

## ⚙️ Installation et démarrage

### 1. Installation des dépendances

```bash
npm install
```

### 2. Configuration de l'API

Créez un fichier `.env` dans le dossier frontend :

```env
REACT_APP_API_URL=http://localhost:3001/api
```

### 3. Démarrage du serveur de développement

```bash
npm start
```

L'application sera accessible sur `http://localhost:3000`

## 🎯 Scripts disponibles

```bash
npm start           # Démarre le serveur de développement
npm run build       # Build de production
npm test           # Lancer les tests
npm run eject      # Éjecter la configuration (attention !)
```

## 🎨 Fonctionnalités de l'interface

### 🏠 Page d'accueil
- Présentation de l'application avec animations
- Navigation vers connexion/inscription
- Design moderne et responsive

### 🔐 Authentification
- Formulaires de connexion et inscription
- Validation temps réel des champs
- Gestion JWT automatique
- Redirection selon l'état de connexion

### ✅ Gestion des tâches
- Interface CRUD complète
- Filtres dynamiques (toutes, en cours, terminées, en retard)
- Gestion des dates d'échéance avec alertes visuelles
- Animations fluides avec Framer Motion
- Mode édition en ligne

## 🔧 Composants principaux

### AuthContext
- Gestion centralisée de l'authentification
- État de connexion global
- Fonctions de connexion/déconnexion
- Vérification automatique du token

### Pages
- **HomePage** : Page d'accueil avec présentation
- **LoginPage** : Formulaire de connexion
- **SignupPage** : Formulaire d'inscription
- **TodosPage** : Interface complète de gestion des tâches

### Services API
- Configuration Axios avec intercepteurs JWT
- Gestion automatique des erreurs
- API structurée (authAPI et todoAPI)

## 📱 Features bonus implémentées

### ✨ Animations
- Animations d'entrée/sortie avec Framer Motion
- Transitions fluides entre les états
- Indicateurs de chargement animés

### ⏰ Gestion avancée des dates
- Formatage intelligent ("Aujourd'hui", "Demain", "Dans X jours")
- Alertes visuelles selon l'urgence
- Tâches en retard mises en évidence

### 🎯 UX optimisée
- Messages de confirmation en temps réel
- Validation côté client
- États de chargement et disabled
- Confirmations pour les actions critiques

## 🚢 Déploiement

### Build de production

```bash
npm run build
```

### Déploiement Vercel (recommandé)

1. Connectez votre repo à Vercel
2. Configurez `REACT_APP_API_URL=https://votre-api-backend.com/api`
3. Déploiement automatique

---

✨ **Interface développée avec les meilleures pratiques React modernes**
