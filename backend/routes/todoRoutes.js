import { 
  creerNouvelleTache, 
  obtenirMesTaches, 
  mettreAJourMaTache, 
  supprimerMaTache 
} from '../controllers/todoController.js';
import { ajouterInfosUtilisateur } from '../middlewares/auth.js';

/**
 * Routes des tâches (To-do)
 * Toutes les routes sont protégées par authentification JWT
 */
export default async function todoRoutes(fastify, options) {
  
  // Middleware d'authentification pour toutes les routes todos
  fastify.addHook('preHandler', ajouterInfosUtilisateur);
  
  // GET /api/todos - Récupérer toutes les tâches de l'utilisateur
  fastify.get('/', obtenirMesTaches);
  
  // POST /api/todos - Créer une nouvelle tâche
  fastify.post('/', creerNouvelleTache);
  
  // PUT /api/todos/:id - Mettre à jour une tâche
  fastify.put('/:id', mettreAJourMaTache);
  
  // DELETE /api/todos/:id - Supprimer une tâche
  fastify.delete('/:id', supprimerMaTache);
  
}
