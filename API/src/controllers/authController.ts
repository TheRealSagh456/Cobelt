import type { FastifyReply, FastifyRequest } from 'fastify';
import { registerSchema } from '../schemas/registerSchema.js';
import {
  loginService,
  meService,
  registerService,
} from '../services/authService.js';
import { loginSchema } from '../schemas/loginSchema.js';
import { meSchema } from '../schemas/meSchema.js';

export async function register(request: FastifyRequest, reply: FastifyReply) {
  const data = registerSchema.parse(request.body);

  const user = await registerService(data);

  const token = await reply.jwtSign(
    { email: user.email },
    { sign: { sub: user.id } },
  );

  return reply.status(201).send({ user, token });
}

export async function login(request: FastifyRequest, reply: FastifyReply) {
  const data = loginSchema.parse(request.body);

  const { user } = await loginService(data);

  const token = await reply.jwtSign(
    { email: user.email },
    { sign: { sub: user.id } },
  );

  return reply.status(200).send({
    message: 'Logged successfully',
    user,
    token,
  });
}

export async function me(request: FastifyRequest, reply: FastifyReply) {
  const data = meSchema.parse(request.user);

  const { user } = await meService(data.sub);

  return reply.status(200).send(user);
}
