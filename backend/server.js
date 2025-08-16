import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import sensible from '@fastify/sensible';
import authRoutes from './routes/authRoutes.js';
import todoRoutes from './routes/todoRoutes.js';
import dotenv from 'dotenv';

// Charger la configuration depuis .env
dotenv.config();

// Création de l'instance Fastify
const fastify = Fastify({
  logger: process.env.NODE_ENV === 'development' // Logger activé uniquement en dev
});

// Enregistrement des plugins
fastify.register(sensible);
fastify.register(cors, { 
  origin: process.env.FRONTEND_URL,
  credentials: true
});
fastify.register(jwt, { 
  secret: process.env.JWT_SECRET
});

// Enregistrement des routes
fastify.register(authRoutes, { prefix: '/api/auth' });
fastify.register(todoRoutes, { prefix: '/api/todos' });

// Démarrage du serveur
const start = async () => {
  try {
    await fastify.listen({ port: process.env.PORT });
    fastify.log.info(`Serveur démarré sur : http://localhost:${process.env.PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
