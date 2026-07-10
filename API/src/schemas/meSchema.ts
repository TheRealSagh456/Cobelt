import z from 'zod';

export const meSchema = z.object(
  //Adição redundante pois ja foi validado pelo JWT
  {
    sub: z.string({ error: 'Formato do id inválido.' }),
    email: z.string({ error: 'Formato do email inválido.' }),
  },
  { error: 'Formato do dado inválido.' },
);
