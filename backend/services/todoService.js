import prisma from '../config/database.js';

/**
 * Service de gestion des tâches (To-do)
 * Contient toute la logique métier liée aux tâches des utilisateurs
 */

/**
 * Crée une nouvelle tâche
 * @param {Object} donneesTache - Les données de la tâche
 * @param {number} userId - L'ID de l'utilisateur
 * @returns {Promise<Object>} La tâche créée
 */
export const creerTache = async (donneesTache, userId) => {
  const { titre, description, dateEcheance } = donneesTache;

  const nouvelleTache = await prisma.todo.create({
    data: {
      titre,
      description,
      dateEcheance,
      userId
    }
  });

  return nouvelleTache;
};

/**
 * Récupère toutes les tâches d'un utilisateur
 * @param {number} userId - L'ID de l'utilisateur
 * @returns {Promise<Array>} Liste des tâches
 */
export const obtenirTachesParUtilisateur = async (userId) => {
  const taches = await prisma.todo.findMany({
    where: { userId }
  });

  return taches;
};

/**
 * Met à jour une tâche
 * @param {number} id - L'ID de la tâche
 * @param {Object} donneesMaj - Les nouvelles données de la tâche
 * @returns {Promise<Object>} La tâche mise à jour
 */
export const mettreAJourTache = async (id, donneesMaj) => {
  const tacheMaj = await prisma.todo.update({
    where: { id },
    data: donneesMaj
  });

  return tacheMaj;
};

/**
 * Supprime une tâche
 * @param {number} id - L'ID de la tâche
 * @returns {Promise<Object>} La tâche supprimée
 */
export const supprimerTache = async (id) => {
  const tacheSupprimee = await prisma.todo.delete({
    where: { id }
  });

  return tacheSupprimee;
};
