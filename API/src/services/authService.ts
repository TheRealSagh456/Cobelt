import bcrypt from 'bcryptjs';
import { AppError } from '../error/AppError.js';
import { prisma } from '../libs/prisma.js';

export async function registerService(data: {
  nome: string;
  email: string;
  password: string;
}) {
  const takenEmail = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (takenEmail) {
    throw new AppError(409, 'CONFLICT', 'Email já registrado');
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const { passwordHash, ...user } = await prisma.user.create({
    data: {
      email: data.email,
      nome: data.nome,
      passwordHash: hashedPassword,
    },
  });

  return user;
}

export async function loginService(data: { email: string; password: string }) {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (!user) {
    throw new AppError(401, 'INVALID', 'Credenciais inválidas');
  }

  const isPasswordValid = await bcrypt.compare(
    data.password,
    user.passwordHash,
  );

  if (!isPasswordValid) {
    throw new AppError(401, 'INVALID', 'Credenciais inválidas');
  }

  const { passwordHash, ...safeUser } = user;

  return {
    user: safeUser,
  };
}

export async function meService(id: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: id,
    },
  });

  if (!user) {
    throw new AppError(404, 'NOT_FOUND', 'Usuário não encontrado');
  }

  const { passwordHash, ...safeUser } = user;

  return {
    user: safeUser,
  };
}
