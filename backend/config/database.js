import { PrismaClient } from '@prisma/client';

/**
 * Instance unique de Prisma Client pour l'application
 * Utilise le pattern Singleton pour éviter les connexions multiples
 */
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
});

// Gestion propre de la fermeture de la connexion
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

export default prisma;
