import { envSchema } from '../schemas/@envSchema.js';

export const env = envSchema.parse(process.env);
