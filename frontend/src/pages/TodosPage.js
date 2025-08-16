import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { todoAPI } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Page principale de gestion des tâches
 * Interface complète de To-Do List avec toutes les fonctionnalités
 */
const TodosPage = () => {
  const { utilisateur, deconnecter, estConnecte } = useAuth();
  const navigate = useNavigate();

  const [taches, setTaches] = useState([]);
  const [estEnChargement, setEstEnChargement] = useState(true);
  const [message, setMessage] = useState('');
  const [filtreActuel, setFiltreActuel] = useState('toutes');
  const [nouvelleTache, setNouvelleTache] = useState({
    titre: '',
    description: '',
    dateEcheance: ''
  });
  const [tacheEnModification, setTacheEnModification] = useState(null);

  // Rediriger si pas connecté
  useEffect(() => {
    if (!estConnecte) {
      navigate('/connexion');
    }
  }, [estConnecte, navigate]);

  // Charger les tâches au montage
  useEffect(() => {
    if (estConnecte) {
      chargerTaches();
    }
  }, [estConnecte]);

  /**
   * Charge toutes les tâches de l'utilisateur
   */
  const chargerTaches = async () => {
    try {
      const response = await todoAPI.obtenirTaches();
      if (response.success) {
        setTaches(response.data);
      }
    } catch (error) {
      console.error('Erreur chargement tâches:', error);
      setMessage('Erreur lors du chargement des tâches');
    } finally {
      setEstEnChargement(false);
    }
  };

  /**
   * Crée une nouvelle tâche
   */
  const creerTache = async (e) => {
    e.preventDefault();
    
    if (!nouvelleTache.titre.trim()) {
      setMessage('Le titre de la tâche est obligatoire');
      return;
    }

    try {
      const donnees = {
        ...nouvelleTache,
        dateEcheance: nouvelleTache.dateEcheance || null
      };

      const response = await todoAPI.creerTache(donnees);
      if (response.success) {
        setTaches(prev => [response.data, ...prev]);
        setNouvelleTache({ titre: '', description: '', dateEcheance: '' });
        setMessage('Tâche créée avec succès !');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Erreur création tâche:', error);
      setMessage('Erreur lors de la création de la tâche');
    }
  };

  /**
   * Met à jour une tâche
   */
  const mettreAJourTache = async (id, donnees) => {
    try {
      const response = await todoAPI.mettreAJourTache(id, donnees);
      if (response.success) {
        setTaches(prev => prev.map(tache => 
          tache.id === id ? response.data : tache
        ));
        setTacheEnModification(null);
        setMessage('Tâche mise à jour !');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Erreur mise à jour tâche:', error);
      setMessage('Erreur lors de la mise à jour');
    }
  };

  /**
   * Supprime une tâche
   */
  const supprimerTache = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      return;
    }

    try {
      await todoAPI.supprimerTache(id);
      setTaches(prev => prev.filter(tache => tache.id !== id));
      setMessage('Tâche supprimée !');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Erreur suppression tâche:', error);
      setMessage('Erreur lors de la suppression');
    }
  };

  /**
   * Bascule l'état terminé d'une tâche
   */
  const basculerTermine = async (id, termine) => {
    await mettreAJourTache(id, { termine: !termine });
  };

  /**
   * Filtre les tâches selon le filtre actuel
   */
  const tachesFiltrees = taches.filter(tache => {
    switch (filtreActuel) {
      case 'en-cours':
        return !tache.termine;
      case 'terminees':
        return tache.termine;
      case 'en-retard':
        return !tache.termine && tache.dateEcheance && new Date(tache.dateEcheance) < new Date();
      default:
        return true;
    }
  });

  /**
   * Détermine la classe CSS selon l'état de la tâche
   */
  const obtenirClasseTache = (tache) => {
    let classes = 'card transition-all duration-300 ';
    
    if (tache.termine) {
      classes += 'todo-completed ';
    }
    
    if (!tache.termine && tache.dateEcheance && new Date(tache.dateEcheance) < new Date()) {
      classes += 'todo-overdue ';
    }
    
    return classes;
  };

  /**
   * Formate la date d'échéance
   */
  const formaterDateEcheance = (dateEcheance) => {
    if (!dateEcheance) return null;
    
    const date = new Date(dateEcheance);
    const maintenant = new Date();
    const diffJours = Math.ceil((date - maintenant) / (1000 * 60 * 60 * 24));
    
    if (diffJours < 0) {
      return <span className="due-date-overdue">En retard de {Math.abs(diffJours)} jour(s)</span>;
    } else if (diffJours === 0) {
      return <span className="due-date-overdue">Aujourd'hui</span>;
    } else if (diffJours === 1) {
      return <span className="due-date-soon">Demain</span>;
    } else if (diffJours <= 7) {
      return <span className="due-date-soon">Dans {diffJours} jours</span>;
    } else {
      return <span className="text-gray-600">{date.toLocaleDateString('fr-FR')}</span>;
    }
  };

  if (estEnChargement) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de vos tâches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-primary-600">🎯 BestTodo</h1>
              {utilisateur && (
                <span className="text-gray-600">
                  Bonjour, <strong>{utilisateur.prenom}</strong> !
                </span>
              )}
            </div>
            <button
              onClick={deconnecter}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              Se déconnecter
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Message */}
        <AnimatePresence>
          {message && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`alert ${message.includes('succès') || message.includes('créée') || message.includes('mise à jour') || message.includes('supprimée') ? 'alert-success' : 'alert-error'}`}
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Formulaire de création */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">Ajouter une nouvelle tâche</h2>
          <form onSubmit={creerTache} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Titre de la tâche *"
                value={nouvelleTache.titre}
                onChange={(e) => setNouvelleTache(prev => ({ ...prev, titre: e.target.value }))}
                className="input-field"
                required
              />
            </div>
            <div>
              <textarea
                placeholder="Description (optionnelle)"
                value={nouvelleTache.description}
                onChange={(e) => setNouvelleTache(prev => ({ ...prev, description: e.target.value }))}
                className="input-field resize-none"
                rows="3"
              />
            </div>
            <div className="flex gap-4">
              <input
                type="datetime-local"
                value={nouvelleTache.dateEcheance}
                onChange={(e) => setNouvelleTache(prev => ({ ...prev, dateEcheance: e.target.value }))}
                className="input-field flex-1"
                min={new Date().toISOString().slice(0, 16)}
              />
              <button type="submit" className="btn-primary">
                Ajouter la tâche
              </button>
            </div>
          </form>
        </motion.div>

        {/* Filtres */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { key: 'toutes', label: 'Toutes', count: taches.length },
            { key: 'en-cours', label: 'En cours', count: taches.filter(t => !t.termine).length },
            { key: 'terminees', label: 'Terminées', count: taches.filter(t => t.termine).length },
            { key: 'en-retard', label: 'En retard', count: taches.filter(t => !t.termine && t.dateEcheance && new Date(t.dateEcheance) < new Date()).length }
          ].map(filtre => (
            <button
              key={filtre.key}
              onClick={() => setFiltreActuel(filtre.key)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filtreActuel === filtre.key
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              }`}
            >
              {filtre.label} ({filtre.count})
            </button>
          ))}
        </div>

        {/* Liste des tâches */}
        <div className="space-y-4">
          <AnimatePresence>
            {tachesFiltrees.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                  {filtreActuel === 'toutes' ? 'Aucune tâche' : `Aucune tâche ${filtreActuel.replace('-', ' ')}`}
                </h3>
                <p className="text-gray-600">
                  {filtreActuel === 'toutes' 
                    ? 'Commencez par ajouter votre première tâche !' 
                    : 'Changez le filtre pour voir d\'autres tâches.'}
                </p>
              </motion.div>
            ) : (
              tachesFiltrees.map((tache) => (
                <motion.div
                  key={tache.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={obtenirClasseTache(tache)}
                >
                  {tacheEnModification === tache.id ? (
                    // Mode édition
                    <EditTache
                      tache={tache}
                      onSave={(donnees) => mettreAJourTache(tache.id, donnees)}
                      onCancel={() => setTacheEnModification(null)}
                    />
                  ) : (
                    // Mode affichage
                    <div className="flex items-start space-x-4">
                      <input
                        type="checkbox"
                        checked={tache.termine}
                        onChange={() => basculerTermine(tache.id, tache.termine)}
                        className="mt-1 h-5 w-5 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-lg font-medium todo-title ${tache.termine ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                          {tache.titre}
                        </h3>
                        {tache.description && (
                          <p className="text-gray-600 mt-1">{tache.description}</p>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          {tache.dateEcheance && (
                            <div className="text-sm">
                              {formaterDateEcheance(tache.dateEcheance)}
                            </div>
                          )}
                          <div className="flex space-x-2">
                            <button
                              onClick={() => setTacheEnModification(tache.id)}
                              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                            >
                              Modifier
                            </button>
                            <button
                              onClick={() => supprimerTache(tache.id)}
                              className="text-red-600 hover:text-red-800 text-sm font-medium"
                            >
                              Supprimer
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

/**
 * Composant pour éditer une tâche
 */
const EditTache = ({ tache, onSave, onCancel }) => {
  const [donnees, setDonnees] = useState({
    titre: tache.titre,
    description: tache.description || '',
    dateEcheance: tache.dateEcheance ? new Date(tache.dateEcheance).toISOString().slice(0, 16) : ''
  });

  const gererSoumission = (e) => {
    e.preventDefault();
    onSave({
      ...donnees,
      dateEcheance: donnees.dateEcheance || null
    });
  };

  return (
    <form onSubmit={gererSoumission} className="space-y-4">
      <input
        type="text"
        value={donnees.titre}
        onChange={(e) => setDonnees(prev => ({ ...prev, titre: e.target.value }))}
        className="input-field"
        required
      />
      <textarea
        value={donnees.description}
        onChange={(e) => setDonnees(prev => ({ ...prev, description: e.target.value }))}
        className="input-field resize-none"
        rows="3"
        placeholder="Description (optionnelle)"
      />
      <div className="flex gap-4">
        <input
          type="datetime-local"
          value={donnees.dateEcheance}
          onChange={(e) => setDonnees(prev => ({ ...prev, dateEcheance: e.target.value }))}
          className="input-field flex-1"
          min={new Date().toISOString().slice(0, 16)}
        />
        <div className="flex gap-2">
          <button type="submit" className="btn-success">
            Sauvegarder
          </button>
          <button type="button" onClick={onCancel} className="btn-danger">
            Annuler
          </button>
        </div>
      </div>
    </form>
  );
};

export default TodosPage;
