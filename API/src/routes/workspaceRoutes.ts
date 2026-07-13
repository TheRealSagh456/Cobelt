import type { FastifyInstance } from 'fastify';
import { create } from '../controllers/workspaceController.js';
import verifyJWT from '../middlewares/verifyJWT.js';

export default function workspaceRoutes(app: FastifyInstance) {
  app.post('/workspaces', { onRequest: [verifyJWT] }, create);
}
