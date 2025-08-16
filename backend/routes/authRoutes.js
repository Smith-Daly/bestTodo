import { inscription, connexion, verifierToken } from '../controllers/authController.js';
import { ajouterInfosUtilisateur } from '../middlewares/auth.js';

/**
 * Routes d'authentification
 * Définit les endpoints pour l'inscription, connexion et vérification de token
 */
export default async function authRoutes(fastify, options) {
  
  // Route d'inscription
  fastify.post('/inscription', inscription);
  
  // Route de connexion
  fastify.post('/connexion', connexion);
  
  // Route de vérification du token (protégée)
  fastify.get('/verifier-token', {
    preHandler: [ajouterInfosUtilisateur]
  }, verifierToken);
  
}
