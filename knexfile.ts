import 'dotenv/config';

module.exports = {
  client: 'pg',
  connection: {
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'reputation_db',
  },
  migrations: {
    directory: './src/db/migrations',
  },
};