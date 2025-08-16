import Joi from 'joi';

/**
 * Schémas de validation pour l'API BestTodo
 * Utilise Joi pour valider les données d'entrée
 */

// Validation pour l'inscription d'un utilisateur
export const schemaInscription = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'L\'email doit être valide',
      'any.required': 'L\'email est obligatoire'
    }),
  nom: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.min': 'Le nom doit contenir au moins 2 caractères',
      'string.max': 'Le nom ne peut pas dépasser 50 caractères',
      'any.required': 'Le nom est obligatoire'
    }),
  prenom: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.min': 'Le prénom doit contenir au moins 2 caractères',
      'string.max': 'Le prénom ne peut pas dépasser 50 caractères',
      'any.required': 'Le prénom est obligatoire'
    }),
  motDePasse: Joi.string()
    .min(6)
    .required()
    .messages({
      'string.min': 'Le mot de passe doit contenir au moins 6 caractères',
      'any.required': 'Le mot de passe est obligatoire'
    })
});

// Validation pour la connexion
export const schemaConnexion = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'L\'email doit être valide',
      'any.required': 'L\'email est obligatoire'
    }),
  motDePasse: Joi.string()
    .required()
    .messages({
      'any.required': 'Le mot de passe est obligatoire'
    })
});

// Validation pour créer une tâche
export const schemaCreerTodo = Joi.object({
  titre: Joi.string()
    .min(1)
    .max(200)
    .required()
    .messages({
      'string.min': 'Le titre ne peut pas être vide',
      'string.max': 'Le titre ne peut pas dépasser 200 caractères',
      'any.required': 'Le titre est obligatoire'
    }),
  description: Joi.string()
    .max(1000)
    .allow('')
    .messages({
      'string.max': 'La description ne peut pas dépasser 1000 caractères'
    }),
  dateEcheance: Joi.date()
    .iso()
    .allow(null)
    .messages({
      'date.format': 'La date d\'échéance doit être au format ISO'
    })
});

// Validation pour mettre à jour une tâche
export const schemaMettreAJourTodo = Joi.object({
  titre: Joi.string()
    .min(1)
    .max(200)
    .messages({
      'string.min': 'Le titre ne peut pas être vide',
      'string.max': 'Le titre ne peut pas dépasser 200 caractères'
    }),
  description: Joi.string()
    .max(1000)
    .allow('')
    .messages({
      'string.max': 'La description ne peut pas dépasser 1000 caractères'
    }),
  termine: Joi.boolean()
    .messages({
      'boolean.base': 'Le statut doit être vrai ou faux'
    }),
  dateEcheance: Joi.date()
    .iso()
    .allow(null)
    .messages({
      'date.format': 'La date d\'échéance doit être au format ISO'
    })
});

/**
 * Fonction utilitaire pour valider les données
 */
export const validerDonnees = (schema, data) => {
  const { error, value } = schema.validate(data, { abortEarly: false });
  
  if (error) {
    const messages = error.details.map(detail => detail.message);
    return { 
      estValide: false, 
      erreurs: messages 
    };
  }
  
  return { 
    estValide: true, 
    donnees: value 
  };
};
