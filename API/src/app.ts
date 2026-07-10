import fastifyJwt from '@fastify/jwt';
import errorHandler from './error/errorHandler.js';
import Fastify from 'fastify';
import { env } from './libs/env.js';
import authRoutes from './routes/authRoutes.js';

export default function App() {
  const app = Fastify({ logger: true });

  app.register(fastifyJwt, {
    secret: env.JWT_SECRET,
  });
  app.register(authRoutes);

  app.setErrorHandler(errorHandler);

  return app;
}
