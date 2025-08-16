import { 
  creerTache, 
  obtenirTachesParUtilisateur, 
  mettreAJourTache, 
  supprimerTache 
} from '../services/todoService.js';
import { validerDonnees, schemaCreerTodo, schemaMettreAJourTodo } from '../utils/validation.js';

/**
 * Contrôleur des tâches (To-do)
 * Gère toutes les opérations CRUD sur les tâches
 */

/**
 * Créer une nouvelle tâche
 */
export const creerNouvelleTache = async (request, reply) => {
  try {
    // Validation des données d'entrée
    const { estValide, erreurs, donnees } = validerDonnees(schemaCreerTodo, request.body);
    
    if (!estValide) {
      return reply.status(400).send({
        success: false,
        message: 'Données invalides',
        erreurs
      });
    }

    // Créer la tâche via le service
    const nouvelleTache = await creerTache(donnees, request.user.userId);

    reply.status(201).send({
      success: true,
      message: 'Tâche créée avec succès',
      data: nouvelleTache
    });

  } catch (error) {
    reply.status(500).send({
      success: false,
      message: 'Erreur lors de la création de la tâche',
      error: error.message
    });
  }
};

/**
 * Récupérer toutes les tâches de l'utilisateur connecté
 */
export const obtenirMesTaches = async (request, reply) => {
  try {
    const taches = await obtenirTachesParUtilisateur(request.user.userId);

    reply.status(200).send({
      success: true,
      message: `${taches.length} tâche(s) trouvée(s)`,
      data: taches
    });

  } catch (error) {
    reply.status(500).send({
      success: false,
      message: 'Erreur lors de la récupération des tâches',
      error: error.message
    });
  }
};

/**
 * Mettre à jour une tâche
 */
export const mettreAJourMaTache = async (request, reply) => {
  try {
    const { id } = request.params;
    
    // Validation des données d'entrée
    const { estValide, erreurs, donnees } = validerDonnees(schemaMettreAJourTodo, request.body);
    
    if (!estValide) {
      return reply.status(400).send({
        success: false,
        message: 'Données invalides',
        erreurs
      });
    }

    // Vérifier que la tâche appartient à l'utilisateur
    const tacheExistante = await obtenirTachesParUtilisateur(request.user.userId);
    const tacheAppartientUtilisateur = tacheExistante.some(tache => tache.id === parseInt(id));
    
    if (!tacheAppartientUtilisateur) {
      return reply.status(403).send({
        success: false,
        message: 'Vous n\'avez pas le droit de modifier cette tâche',
        error: 'FORBIDDEN'
      });
    }

    // Mettre à jour la tâche
    const tacheMiseAJour = await mettreAJourTache(parseInt(id), donnees);

    reply.status(200).send({
      success: true,
      message: 'Tâche mise à jour avec succès',
      data: tacheMiseAJour
    });

  } catch (error) {
    if (error.code === 'P2025') { // Prisma: Record not found
      return reply.status(404).send({
        success: false,
        message: 'Tâche non trouvée',
        error: 'NOT_FOUND'
      });
    }

    reply.status(500).send({
      success: false,
      message: 'Erreur lors de la mise à jour de la tâche',
      error: error.message
    });
  }
};

/**
 * Supprimer une tâche
 */
export const supprimerMaTache = async (request, reply) => {
  try {
    const { id } = request.params;
    
    // Vérifier que la tâche appartient à l'utilisateur
    const tacheExistante = await obtenirTachesParUtilisateur(request.user.userId);
    const tacheAppartientUtilisateur = tacheExistante.some(tache => tache.id === parseInt(id));
    
    if (!tacheAppartientUtilisateur) {
      return reply.status(403).send({
        success: false,
        message: 'Vous n\'avez pas le droit de supprimer cette tâche',
        error: 'FORBIDDEN'
      });
    }

    // Supprimer la tâche
    await supprimerTache(parseInt(id));

    reply.status(200).send({
      success: true,
      message: 'Tâche supprimée avec succès'
    });

  } catch (error) {
    if (error.code === 'P2025') { // Prisma: Record not found
      return reply.status(404).send({
        success: false,
        message: 'Tâche non trouvée',
        error: 'NOT_FOUND'
      });
    }

    reply.status(500).send({
      success: false,
      message: 'Erreur lors de la suppression de la tâche',
      error: error.message
    });
  }
};
