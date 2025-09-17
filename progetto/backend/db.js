import pgPromise from 'pg-promise';
import dotenv from 'dotenv';

dotenv.config();

const pgp = pgPromise();
const db = pgp({
  host: 'localhost',
  port: 5432,
  database: 'nome_tuo_db',
  user: 'tuo_user',
  password: 'tua_password'
});

export default db;
