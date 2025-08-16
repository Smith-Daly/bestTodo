import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

/**
 * Page d'inscription
 * Formulaire d'inscription avec validation complète
 */
const SignupPage = () => {
  const { inscrire, estConnecte } = useAuth();
  const navigate = useNavigate();
  
  const [donnees, setDonnees] = useState({
    email: '',
    nom: '',
    prenom: '',
    motDePasse: '',
    confirmerMotDePasse: ''
  });
  const [erreurs, setErreurs] = useState({});
  const [message, setMessage] = useState('');
  const [estEnChargement, setEstEnChargement] = useState(false);

  // Rediriger si déjà connecté
  useEffect(() => {
    if (estConnecte) {
      navigate('/todos');
    }
  }, [estConnecte, navigate]);

  const gererChangement = (e) => {
    const { name, value } = e.target;
    setDonnees(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Effacer l'erreur du champ modifié
    if (erreurs[name]) {
      setErreurs(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validerFormulaire = () => {
    const nouvellesErreurs = {};

    // Validation email
    if (!donnees.email) {
      nouvellesErreurs.email = 'L\'email est obligatoire';
    } else if (!/\S+@\S+\.\S+/.test(donnees.email)) {
      nouvellesErreurs.email = 'Format d\'email invalide';
    }

    // Validation nom
    if (!donnees.nom || donnees.nom.trim().length < 2) {
      nouvellesErreurs.nom = 'Le nom doit contenir au moins 2 caractères';
    }

    // Validation prénom
    if (!donnees.prenom || donnees.prenom.trim().length < 2) {
      nouvellesErreurs.prenom = 'Le prénom doit contenir au moins 2 caractères';
    }

    // Validation mot de passe
    if (!donnees.motDePasse) {
      nouvellesErreurs.motDePasse = 'Le mot de passe est obligatoire';
    } else if (donnees.motDePasse.length < 6) {
      nouvellesErreurs.motDePasse = 'Le mot de passe doit contenir au moins 6 caractères';
    }

    // Validation confirmation mot de passe
    if (!donnees.confirmerMotDePasse) {
      nouvellesErreurs.confirmerMotDePasse = 'Veuillez confirmer le mot de passe';
    } else if (donnees.motDePasse !== donnees.confirmerMotDePasse) {
      nouvellesErreurs.confirmerMotDePasse = 'Les mots de passe ne correspondent pas';
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  };

  const gererSoumission = async (e) => {
    e.preventDefault();
    
    if (!validerFormulaire()) {
      return;
    }

    setEstEnChargement(true);
    setMessage('');

    try {
      const { confirmerMotDePasse, ...donneesInscription } = donnees;
      const resultat = await inscrire(donneesInscription);
      
      if (resultat.success) {
        setMessage(resultat.message);
        setTimeout(() => {
          navigate('/todos');
        }, 1000);
      } else {
        setMessage(resultat.message);
      }
    } catch (error) {
      setMessage('Erreur lors de l\'inscription. Veuillez réessayer.');
    } finally {
      setEstEnChargement(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-8"
      >
        <div className="card">
          {/* En-tête */}
          <div className="text-center mb-8">
            <Link to="/" className="text-3xl font-bold text-primary-600">
              🎯 BestTodo
            </Link>
            <h2 className="mt-4 text-2xl font-bold text-gray-900">
              Créer un compte
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Rejoignez BestTodo et organisez vos tâches
            </p>
          </div>

          {/* Formulaire */}
          <form onSubmit={gererSoumission} className="space-y-6">
            {/* Nom et Prénom */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-2">
                  Prénom
                </label>
                <input
                  id="prenom"
                  name="prenom"
                  type="text"
                  value={donnees.prenom}
                  onChange={gererChangement}
                  className={`input-field ${erreurs.prenom ? 'border-red-500' : ''}`}
                  placeholder="Smith-Daly"
                />
                {erreurs.prenom && (
                  <p className="mt-1 text-sm text-red-600">{erreurs.prenom}</p>
                )}
              </div>

              <div>
                <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-2">
                  Nom
                </label>
                <input
                  id="nom"
                  name="nom"
                  type="text"
                  value={donnees.nom}
                  onChange={gererChangement}
                  className={`input-field ${erreurs.nom ? 'border-red-500' : ''}`}
                  placeholder="Profil"
                />
                {erreurs.nom && (
                  <p className="mt-1 text-sm text-red-600">{erreurs.nom}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Adresse email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={donnees.email}
                onChange={gererChangement}
                className={`input-field ${erreurs.email ? 'border-red-500' : ''}`}
                placeholder="smithdaly@gmail.com"
              />
              {erreurs.email && (
                <p className="mt-1 text-sm text-red-600">{erreurs.email}</p>
              )}
            </div>

            {/* Mot de passe */}
            <div>
              <label htmlFor="motDePasse" className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                id="motDePasse"
                name="motDePasse"
                type="password"
                value={donnees.motDePasse}
                onChange={gererChangement}
                className={`input-field ${erreurs.motDePasse ? 'border-red-500' : ''}`}
                placeholder="••••••••"
              />
              {erreurs.motDePasse && (
                <p className="mt-1 text-sm text-red-600">{erreurs.motDePasse}</p>
              )}
            </div>

            {/* Confirmation mot de passe */}
            <div>
              <label htmlFor="confirmerMotDePasse" className="block text-sm font-medium text-gray-700 mb-2">
                Confirmer le mot de passe
              </label>
              <input
                id="confirmerMotDePasse"
                name="confirmerMotDePasse"
                type="password"
                value={donnees.confirmerMotDePasse}
                onChange={gererChangement}
                className={`input-field ${erreurs.confirmerMotDePasse ? 'border-red-500' : ''}`}
                placeholder="••••••••"
              />
              {erreurs.confirmerMotDePasse && (
                <p className="mt-1 text-sm text-red-600">{erreurs.confirmerMotDePasse}</p>
              )}
            </div>

            {/* Message */}
            {message && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`alert ${message.includes('succès') ? 'alert-success' : 'alert-error'}`}
              >
                {message}
              </motion.div>
            )}

            {/* Bouton de soumission */}
            <button
              type="submit"
              disabled={estEnChargement}
              className={`w-full btn-primary ${estEnChargement ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {estEnChargement ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Création du compte...
                </span>
              ) : (
                'Créer mon compte'
              )}
            </button>
          </form>

          {/* Lien vers connexion */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Déjà un compte ?{' '}
              <Link
                to="/connexion"
                className="font-medium text-primary-600 hover:text-primary-500 transition-colors"
              >
                Se connecter
              </Link>
            </p>
          </div>
        </div>

        {/* Retour à l'accueil */}
        <div className="text-center">
          <Link
            to="/"
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            ← Retour à l'accueil
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default SignupPage;
