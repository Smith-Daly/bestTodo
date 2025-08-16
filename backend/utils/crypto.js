import bcrypt from 'bcryptjs';

/**
 * Utilitaires pour la gestion sécurisée des mots de passe
 */

// Nombre de rounds pour le hashage (10 est suffisant pour la plupart des cas)
const SALT_ROUNDS = 10;

/**
 * Hash un mot de passe
 * @param {string} motDePasse - Le mot de passe en clair
 * @returns {Promise<string>} Le mot de passe hashé
 */
export const hasherMotDePasse = async (motDePasse) => {
  try {
    const hash = await bcrypt.hash(motDePasse, SALT_ROUNDS);
    return hash;
  } catch (error) {
    throw new Error('Erreur lors du hashage du mot de passe');
  }
};

/**
 * Vérifie si un mot de passe correspond au hash
 * @param {string} motDePasse - Le mot de passe en clair
 * @param {string} hash - Le hash stocké en base
 * @returns {Promise<boolean>} True si le mot de passe correspond
 */
export const verifierMotDePasse = async (motDePasse, hash) => {
  try {
    const corresponde = await bcrypt.compare(motDePasse, hash);
    return corresponde;
  } catch (error) {
    throw new Error('Erreur lors de la vérification du mot de passe');
  }
};
