import type { FastifyInstance } from 'fastify';
import { login, register } from '../controllers/authController.js';

export default function authRoutes(app: FastifyInstance) {
  app.post('/auth/register', register);
  app.post('/auth/login', login);
}
