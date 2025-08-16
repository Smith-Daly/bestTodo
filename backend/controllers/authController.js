import { creerUtilisateur, authentifierUtilisateur } from '../services/userService.js';
import { validerDonnees, schemaInscription, schemaConnexion } from '../utils/validation.js';

/**
 * Contrôleur d'authentification
 * Gère l'inscription et la connexion des utilisateurs
 */

/**
 * Inscription d'un nouvel utilisateur
 */
export const inscription = async (request, reply) => {
  try {
    // Validation des données d'entrée
    const { estValide, erreurs, donnees } = validerDonnees(schemaInscription, request.body);
    
    if (!estValide) {
      return reply.status(400).send({
        success: false,
        message: 'Données invalides',
        erreurs
      });
    }

    // Créer l'utilisateur via le service
    const nouvelUtilisateur = await creerUtilisateur(donnees);

    // Générer le token JWT
    const token = await reply.jwtSign({ 
      userId: nouvelUtilisateur.id, 
      email: nouvelUtilisateur.email 
    });

    reply.status(201).send({
      success: true,
      message: 'Compte créé avec succès',
      data: {
        utilisateur: nouvelUtilisateur,
        token
      }
    });

  } catch (error) {
    reply.status(409).send({
      success: false,
      message: error.message,
      error: 'CONFLICT'
    });
  }
};

/**
 * Connexion d'un utilisateur existant
 */
export const connexion = async (request, reply) => {
  try {
    // Validation des données d'entrée
    const { estValide, erreurs, donnees } = validerDonnees(schemaConnexion, request.body);
    
    if (!estValide) {
      return reply.status(400).send({
        success: false,
        message: 'Données invalides',
        erreurs
      });
    }

    // Authentifier l'utilisateur via le service
    const utilisateur = await authentifierUtilisateur(donnees.email, donnees.motDePasse);

    // Générer le token JWT
    const token = await reply.jwtSign({ 
      userId: utilisateur.id, 
      email: utilisateur.email 
    });

    reply.status(200).send({
      success: true,
      message: `Bienvenue ${utilisateur.prenom} !`,
      data: {
        utilisateur,
        token
      }
    });

  } catch (error) {
    reply.status(401).send({
      success: false,
      message: error.message,
      error: 'UNAUTHORIZED'
    });
  }
};

/**
 * Vérification du token (pour maintenir la session côté client)
 */
export const verifierToken = async (request, reply) => {
  try {
    // Le middleware d'authentification a déjà vérifié le token
    // Les informations utilisateur sont dans request.user
    
    reply.status(200).send({
      success: true,
      message: 'Token valide',
      data: {
        utilisateur: {
          id: request.user.userId,
          email: request.user.email
        }
      }
    });

  } catch (error) {
    reply.status(401).send({
      success: false,
      message: 'Token invalide',
      error: 'UNAUTHORIZED'
    });
  }
};
