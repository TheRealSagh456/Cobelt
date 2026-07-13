import type z from 'zod';
import type { workspaceSchema } from '../schemas/workspaceSchema.js';
import { prisma } from '../libs/prisma.js';

type WorkspaceInput = z.infer<typeof workspaceSchema>;

export default async function workspaceService(
  data: WorkspaceInput,
  ownerId: string,
) {
  const result = await prisma.$transaction(async (tx) => {
    const workspace = await tx.workspace.create({
      data: {
        nome: data.nome,
      },
    });

    const member = await tx.workspaceMember.create({
      data: {
        workspaceId: workspace.id,
        role: 'OWNER',
        userId: ownerId,
      },
    });

    return {
      workspace,
      member,
    };
  });

  return result;
}
