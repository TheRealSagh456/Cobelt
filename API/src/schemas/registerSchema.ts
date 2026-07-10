import z from 'zod';

export const registerSchema = z.object(
  {
    nome: z
      .string({ error: `Nome é obrigatório e deve ser uma string.` })
      .min(2, { error: 'Nome deve ter no mínimo 2 caracteres.' }),
    email: z.email({ error: `Email é obrigatório e deve ser uma string.` }),
    password: z
      .string({ error: `Senha é obrigatória e deve ser uma string` })
      .min(8, 'A senha deve ter no mínimo 8 caracteres.')
      .regex(/[A-Z]/, 'A senha deve conter pelo menos uma letra maiúscula.')
      .regex(/[a-z]/, 'A senha deve conter pelo menos uma letra minúscula.')
      .regex(/[0-9]/, 'A senha deve conter pelo menos um número.')
      .regex(
        /[^a-zA-Z0-9]/,
        'A senha deve conter pelo menos um caractere especial.',
      ),
  },
  { error: 'Formato de dado inválido, deve chegar como um objeto.' },
);
