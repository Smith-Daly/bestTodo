import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

/**
 * Context d'authentification pour gérer l'état de connexion
 * Fournit les fonctions de connexion, déconnexion et vérification du token
 */

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [utilisateur, setUtilisateur] = useState(null);
  const [estConnecte, setEstConnecte] = useState(false);
  const [estEnChargement, setEstEnChargement] = useState(true);

  // Vérifier la connexion au chargement de l'app
  useEffect(() => {
    const verifierConnexionInitiale = async () => {
      try {
        const token = localStorage.getItem('token');
        const utilisateurStocke = localStorage.getItem('user');

        if (token && utilisateurStocke) {
          // Vérifier que le token est toujours valide
          await authAPI.verifierToken();
          
          setUtilisateur(JSON.parse(utilisateurStocke));
          setEstConnecte(true);
        }
      } catch (error) {
        console.error('Erreur lors de la vérification de la connexion:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUtilisateur(null);
        setEstConnecte(false);
      } finally {
        setEstEnChargement(false);
      }
    };
    
    verifierConnexionInitiale();
  }, []);

  /**
   * Vérifie si l'utilisateur est connecté en validant le token
   */
  const verifierConnexion = async () => {
    try {
      const token = localStorage.getItem('token');
      const utilisateurStocke = localStorage.getItem('user');

      if (token && utilisateurStocke) {
        // Vérifier que le token est toujours valide
        await authAPI.verifierToken();
        
        setUtilisateur(JSON.parse(utilisateurStocke));
        setEstConnecte(true);
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de la connexion:', error);
      deconnecter();
    } finally {
      setEstEnChargement(false);
    }
  };

  /**
   * Connexion de l'utilisateur
   */
  const connecter = async (email, motDePasse) => {
    try {
      const response = await authAPI.connexion({ email, motDePasse });
      
      if (response.success) {
        const { utilisateur, token } = response.data;
        
        // Stocker les données dans localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(utilisateur));
        
        // Mettre à jour l'état
        setUtilisateur(utilisateur);
        setEstConnecte(true);
        
        return { success: true, message: response.message };
      }
      
      return { success: false, message: response.message };
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Erreur de connexion' 
      };
    }
  };

  /**
   * Inscription d'un nouvel utilisateur
   */
  const inscrire = async (donnees) => {
    try {
      const response = await authAPI.inscription(donnees);
      
      if (response.success) {
        const { utilisateur, token } = response.data;
        
        // Stocker les données dans localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(utilisateur));
        
        // Mettre à jour l'état
        setUtilisateur(utilisateur);
        setEstConnecte(true);
        
        return { success: true, message: response.message };
      }
      
      return { success: false, message: response.message };
    } catch (error) {
      console.error('Erreur lors de l\'inscription:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Erreur d\'inscription' 
      };
    }
  };

  /**
   * Déconnexion de l'utilisateur
   */
  const deconnecter = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUtilisateur(null);
    setEstConnecte(false);
  };

  const valeurs = {
    utilisateur,
    estConnecte,
    estEnChargement,
    connecter,
    inscrire,
    deconnecter,
    verifierConnexion,
  };

  return (
    <AuthContext.Provider value={valeurs}>
      {children}
    </AuthContext.Provider>
  );
};
