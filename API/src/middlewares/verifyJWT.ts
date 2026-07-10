import type { FastifyReply, FastifyRequest } from 'fastify';
import { AppError } from '../error/AppError.js';

export default async function verifyJWT(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const decoded = await request.jwtVerify();
    request.user = decoded;
  } catch {
    throw new AppError(401, 'UNAUTHORIZED', 'Token inválido ou ausente');
  }
}
