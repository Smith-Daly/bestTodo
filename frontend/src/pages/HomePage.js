import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

/**
 * Page d'accueil de l'application
 * Présentation de l'app et navigation vers connexion/inscription
 */
const HomePage = () => {
  const { estConnecte } = useAuth();
  const navigate = useNavigate();

  // Rediriger vers les todos si déjà connecté
  useEffect(() => {
    if (estConnecte) {
      navigate('/todos');
    }
  }, [estConnecte, navigate]);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="text-center"
        >
          {/* En-tête */}
          <motion.div variants={itemVariants} className="mb-12">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              🎯 <span className="text-primary-600">BestTodo</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              L'application de gestion de tâches moderne et intuitive. 
              Organisez votre vie, augmentez votre productivité !
            </p>
          </motion.div>

          {/* Fonctionnalités */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="card text-center">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-semibold mb-2">Gestion complète</h3>
              <p className="text-gray-600">
                Créez, modifiez et organisez vos tâches facilement
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2">Sécurisé</h3>
              <p className="text-gray-600">
                Vos données sont protégées avec une authentification JWT
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-2">Responsive</h3>
              <p className="text-gray-600">
                Interface moderne adaptée à tous vos appareils
              </p>
            </div>
          </motion.div>

          {/* Boutons d'action */}
          <motion.div variants={itemVariants} className="space-x-4">
            <Link
              to="/inscription"
              className="btn-primary text-lg px-8 py-3 inline-block"
            >
              Commencer gratuitement
            </Link>
            <Link
              to="/connexion"
              className="bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-block"
            >
              Se connecter
            </Link>
          </motion.div>

          {/* Démo */}
          <motion.div variants={itemVariants} className="mt-16">
            <div className="card max-w-md mx-auto">
              <h4 className="text-lg font-semibold mb-4">Aperçu de vos tâches</h4>
              <div className="space-y-3 text-left">
                <div className="flex items-center space-x-3">
                  <input type="checkbox" className="rounded" />
                  <span>Apprendre React</span>
                  <span className="ml-auto text-sm text-primary-600">Aujourd'hui</span>
                </div>
                <div className="flex items-center space-x-3">
                  <input type="checkbox" className="rounded" checked readOnly />
                  <span className="line-through text-gray-500">Configurer l'API</span>
                  <span className="ml-auto text-sm text-success-600">✓ Terminé</span>
                </div>
                <div className="flex items-center space-x-3">
                  <input type="checkbox" className="rounded" />
                  <span>Déployer l'application</span>
                  <span className="ml-auto text-sm text-warning-600">Demain</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">
            © 2025 BestTodo - Développé avec ❤️ par Profil Smith-Daly
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
