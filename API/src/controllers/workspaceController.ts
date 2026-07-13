import type { FastifyReply, FastifyRequest } from 'fastify';
import { workspaceSchema } from '../schemas/workspaceSchema.js';
import { AppError } from '../error/AppError.js';
import workspaceService from '../services/workspaceServices.js';

export async function create(request: FastifyRequest, reply: FastifyReply) {
  const ownerId = request.user.sub;

  if (!ownerId) {
    throw new AppError(
      401,
      'UNAUTHORIZED',
      'Usuário não identificado, criação falhou',
    );
  }

  const parsedWorkspace = workspaceSchema.parse(request.body);

  const newWorkspace = await workspaceService(parsedWorkspace, ownerId);

  return reply.status(201).send(newWorkspace);
}
