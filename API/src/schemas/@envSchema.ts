import z from 'zod';

export const envSchema = z.object({
  PORT: z.coerce.number().default(4002),
  JWT_SECRET: z.string().min(1),
  DATABASE_URL: z.string().min(1),
});
