import '@fastify/jwt';

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { email: string; sub: string };
    user: { email: string; sub: string; iat: number };
  }
}
