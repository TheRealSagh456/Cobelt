import z from 'zod';

export const workspaceSchema = z.object({
  nome: z
    .string({ error: 'É obrigatório inserir um nome' })
    .max(80, { error: 'O nome pode ter no máximo 80 caracteres' })
    .min(2, { error: 'O nome deve ter no mínimo 2 caracteres' }),
});
