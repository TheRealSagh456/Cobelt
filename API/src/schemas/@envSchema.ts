import z from 'zod';

export const envSchema = z.object(
  {
    PORT: z.coerce.number({ error: 'PORT deve ser um número.' }).default(4002),
    JWT_SECRET: z
      .string({ error: 'Formato inválido.' })
      .min(1, { error: 'Mínimo de 1 caractere.' }),
    DATABASE_URL: z
      .string({ error: 'Formato inválido (deve ser string).' })
      .min(1, { error: 'Mínimo de 1 caractere' }),
  },
  {
    error:
      'Dado referente às variáveis de ambiente em falta ou com formato inválido.',
  },
);
