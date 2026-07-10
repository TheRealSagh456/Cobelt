import type { FastifyInstance } from 'fastify';
import { login, me, register } from '../controllers/authController.js';
import verifyJWT from '../middlewares/verifyJWT.js';

export default function authRoutes(app: FastifyInstance) {
  app.post('/auth/register', register);
  app.post('/auth/login', login);
  app.get('/auth/me', { onRequest: [verifyJWT] }, me);
}
