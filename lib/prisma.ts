import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from './generated/prisma/client'


const DB_CONFIG = {
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'user',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'nombre_base',
  connectionLimit: 5,
};

const adapter = new PrismaMariaDb( DB_CONFIG );
export const prisma = new PrismaClient({ adapter });