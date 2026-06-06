import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import { readFileSync } from 'fs';
import { join, dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: resolve(__dirname, '..', '.env') });

async function migrate() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
  });

  console.log('Conectado ao MySQL. Executando migrações...');

  const sqlPath = join(__dirname, 'migrations', '001_create_tables.sql');
  const sql = readFileSync(sqlPath, 'utf8');

  const sqlPath2 = join(__dirname, 'migrations', '002_adapt_schema.sql');
  const sql2 = readFileSync(sqlPath2, 'utf8');

  try {
    await connection.query(sql);
    await connection.query(sql2);
    console.log('Migração executada com sucesso!');
  } catch (err) {
    console.error('Erro na migração:', err.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

migrate();
