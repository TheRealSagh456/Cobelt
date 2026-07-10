import z from 'zod';

export const loginSchema = z.object(
  {
    email: z.email({ error: `Campo obrigatório, e deve ser uma string.` }),
    password: z
      .string({ error: `Campo obrigatório, e deve ser uma string` })
      .min(1, { error: 'A senha deve ter no mínimo 1 caractere.' }),
  },
  { error: 'Formato de dado inválido, deve chegar como um objeto.' },
);
