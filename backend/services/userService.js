import prisma from '../config/database.js';
import { hasherMotDePasse, verifierMotDePasse } from '../utils/crypto.js';

/**
 * Service de gestion des utilisateurs
 * Contient toute la logique métier liée aux utilisateurs
 */

/**
 * Crée un nouvel utilisateur
 * @param {Object} donneesUtilisateur - Les données de l'utilisateur
 * @returns {Promise<Object>} L'utilisateur créé (sans le mot de passe)
 */
export const creerUtilisateur = async (donneesUtilisateur) => {
  const { email, nom, prenom, motDePasse } = donneesUtilisateur;

  // Vérifier si l'email est déjà utilisé
  const utilisateurExistant = await prisma.user.findUnique({
    where: { email }
  });

  if (utilisateurExistant) {
    throw new Error('Un compte avec cet email existe déjà');
  }

  // Hasher le mot de passe
  const motDePasseHash = await hasherMotDePasse(motDePasse);

  // Créer l'utilisateur
  const nouvelUtilisateur = await prisma.user.create({
    data: {
      email,
      nom,
      prenom,
      motDePasse: motDePasseHash
    },
    select: {
      id: true,
      email: true,
      nom: true,
      prenom: true,
      createdAt: true
    }
  });

  return nouvelUtilisateur;
};

/**
 * Authentifie un utilisateur
 * @param {string} email - L'email de l'utilisateur
 * @param {string} motDePasse - Le mot de passe en clair
 * @returns {Promise<Object>} L'utilisateur authentifié (sans le mot de passe)
 */
export const authentifierUtilisateur = async (email, motDePasse) => {
  // Rechercher l'utilisateur par email
  const utilisateur = await prisma.user.findUnique({
    where: { email }
  });

  if (!utilisateur) {
    throw new Error('Email ou mot de passe incorrect');
  }

  // Vérifier le mot de passe
  const motDePasseValide = await verifierMotDePasse(motDePasse, utilisateur.motDePasse);

  if (!motDePasseValide) {
    throw new Error('Email ou mot de passe incorrect');
  }

  // Retourner l'utilisateur sans le mot de passe
  const { motDePasse: _, ...utilisateurSansMotDePasse } = utilisateur;
  return utilisateurSansMotDePasse;
};

/**
 * Récupère un utilisateur par son ID
 * @param {number} userId - L'ID de l'utilisateur
 * @returns {Promise<Object>} L'utilisateur trouvé (sans le mot de passe)
 */
export const obtenirUtilisateurParId = async (userId) => {
  const utilisateur = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      nom: true,
      prenom: true,
      createdAt: true,
      updatedAt: true
    }
  });

  if (!utilisateur) {
    throw new Error('Utilisateur non trouvé');
  }

  return utilisateur;
};
