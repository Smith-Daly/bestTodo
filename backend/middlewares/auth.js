/**
 * Middleware d'authentification JWT pour Fastify
 * Vérifie et décode les tokens JWT pour protéger les routes
 */

/**
 * Middleware pour vérifier l'authentification
 * Utilise le plugin @fastify/jwt intégré à Fastify
 */
export const verifierAuthentification = async (request, reply) => {
  try {
    // Vérifie et décode le token JWT depuis l'en-tête Authorization
    await request.jwtVerify();
  } catch (error) {
    // Si le token est invalide ou manquant
    reply.status(401).send({
      success: false,
      message: 'Token d\'authentification invalide ou manquant',
      error: 'UNAUTHORIZED'
    });
  }
};

/**
 * Hook pre-handler optionnel pour les routes protégées
 * Ajoute les informations utilisateur dans request.user
 */
export const ajouterInfosUtilisateur = async (request, reply) => {
  try {
    await request.jwtVerify();
    
    // Le payload JWT est maintenant disponible dans request.user
    // Contient { userId, email } défini lors de la génération du token
    if (!request.user || !request.user.userId) {
      throw new Error('Informations utilisateur manquantes dans le token');
    }
  } catch (error) {
    reply.status(401).send({
      success: false,
      message: 'Token d\'authentification invalide',
      error: 'UNAUTHORIZED'
    });
  }
};
